import 'package:dio/dio.dart';
import '../config/app_config.dart';
import '../storage/secure_storage.dart';

class ApiClient {
  late final Dio _dio;
  final SecureStorageService _storage;

  ApiClient({SecureStorageService? storage})
      : _storage = storage ?? SecureStorageService() {
    _dio = Dio(
      BaseOptions(
        baseUrl: AppConfig.baseUrl,
        connectTimeout: const Duration(milliseconds: AppConfig.connectTimeoutMs),
        receiveTimeout: const Duration(milliseconds: AppConfig.receiveTimeoutMs),
        headers: {
          'Content-Type': 'application/json',
          'Accept': 'application/json',
        },
      ),
    );

    _dio.interceptors.add(
      InterceptorsWrapper(
        onRequest: (options, handler) async {
          // Attach Bearer Token & Cookie headers if present in secure storage
          final accessToken = await _storage.getAccessToken();
          final refreshToken = await _storage.getRefreshToken();

          if (accessToken != null && accessToken.isNotEmpty) {
            options.headers['Authorization'] = 'Bearer $accessToken';

            final cookieParts = <String>[];
            cookieParts.add('mbd_access_token=$accessToken');
            if (refreshToken != null && refreshToken.isNotEmpty) {
              cookieParts.add('mbd_refresh_token=$refreshToken');
            }
            options.headers['Cookie'] = cookieParts.join('; ');
          }
          return handler.next(options);
        },
        onResponse: (response, handler) async {
          // Automatically parse HttpOnly Set-Cookie headers issued by Next.js backend
          final setCookieHeaders = response.headers['set-cookie'];
          if (setCookieHeaders != null && setCookieHeaders.isNotEmpty) {
            String? access;
            String? refresh;
            for (final header in setCookieHeaders) {
              if (header.contains('mbd_access_token=')) {
                final match = RegExp(r'mbd_access_token=([^;]+)').firstMatch(header);
                if (match != null) access = match.group(1);
              }
              if (header.contains('mbd_refresh_token=')) {
                final match = RegExp(r'mbd_refresh_token=([^;]+)').firstMatch(header);
                if (match != null) refresh = match.group(1);
              }
            }
            if (access != null && access.isNotEmpty) {
              await _storage.saveTokens(accessToken: access, refreshToken: refresh);
            }
          }
          return handler.next(response);
        },
        onError: (DioException error, handler) async {
          if (error.response?.statusCode == 401) {
            // Expired or invalid session - clear auth storage
            await _storage.clearAuthData();
          }
          return handler.next(error);
        },
      ),
    );
  }

  Dio get dio => _dio;

  void updateBaseUrl(String newUrl) {
    _dio.options.baseUrl = newUrl;
  }

  Future<Response> get(String path, {Map<String, dynamic>? queryParameters}) async {
    try {
      return await _dio.get(path, queryParameters: queryParameters);
    } on DioException catch (e) {
      throw _handleError(e);
    }
  }

  Future<Response> post(String path, {dynamic data, Map<String, dynamic>? queryParameters}) async {
    try {
      return await _dio.post(path, data: data, queryParameters: queryParameters);
    } on DioException catch (e) {
      throw _handleError(e);
    }
  }

  Future<Response> put(String path, {dynamic data, Map<String, dynamic>? queryParameters}) async {
    try {
      return await _dio.put(path, data: data, queryParameters: queryParameters);
    } on DioException catch (e) {
      throw _handleError(e);
    }
  }

  Future<Response> delete(String path, {dynamic data}) async {
    try {
      return await _dio.delete(path, data: data);
    } on DioException catch (e) {
      throw _handleError(e);
    }
  }

  ApiException _handleError(DioException e) {
    if (e.type == DioExceptionType.connectionTimeout ||
        e.type == DioExceptionType.receiveTimeout) {
      return ApiException('Connection timeout. Please check your internet connection.', 408);
    } else if (e.type == DioExceptionType.connectionError) {
      return ApiException('Unable to connect to MBD Solutions server.', 503);
    } else if (e.response != null) {
      final statusCode = e.response?.statusCode ?? 500;
      final data = e.response?.data;
      String message = 'An unexpected error occurred';
      if (data is Map<String, dynamic>) {
        message = data['error'] ?? data['message'] ?? message;
      }
      return ApiException(message, statusCode);
    }
    return ApiException(e.message ?? 'Network connection failed', 500);
  }
}

class ApiException implements Exception {
  final String message;
  final int statusCode;

  ApiException(this.message, [this.statusCode = 500]);

  @override
  String toString() => message;
}
