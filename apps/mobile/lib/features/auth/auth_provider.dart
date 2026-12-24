import 'package:flutter_riverpod/flutter_riverpod.dart';
import '../../core/api/api_client.dart';
import '../../core/api/api_endpoints.dart';
import '../../core/storage/secure_storage.dart';

class AuthState {
  final bool isLoading;
  final bool isAuthenticated;
  final Map<String, dynamic>? user;
  final String? errorMessage;

  const AuthState({
    this.isLoading = false,
    this.isAuthenticated = false,
    this.user,
    this.errorMessage,
  });

  AuthState copyWith({
    bool? isLoading,
    bool? isAuthenticated,
    Map<String, dynamic>? user,
    String? errorMessage,
  }) {
    return AuthState(
      isLoading: isLoading ?? this.isLoading,
      isAuthenticated: isAuthenticated ?? this.isAuthenticated,
      user: user ?? this.user,
      errorMessage: errorMessage,
    );
  }
}

final apiClientProvider = Provider<ApiClient>((ref) => ApiClient());
final secureStorageProvider = Provider<SecureStorageService>((ref) => SecureStorageService());

final authProvider = StateNotifierProvider<AuthNotifier, AuthState>((ref) {
  final apiClient = ref.watch(apiClientProvider);
  final storage = ref.watch(secureStorageProvider);
  return AuthNotifier(apiClient, storage);
});

class AuthNotifier extends StateNotifier<AuthState> {
  final ApiClient _apiClient;
  final SecureStorageService _storage;

  AuthNotifier(this._apiClient, this._storage) : super(const AuthState());

  Future<void> checkAuthSession() async {
    state = state.copyWith(isLoading: true);
    try {
      final token = await _storage.getAccessToken();
      final cachedUser = await _storage.getUser();

      if (token != null && token.isNotEmpty) {
        try {
          final res = await _apiClient.get(ApiEndpoints.me);
          if (res.statusCode == 200 && res.data != null) {
            final userData = Map<String, dynamic>.from(res.data);
            await _storage.saveUser(userData);
            state = state.copyWith(
              isLoading: false,
              isAuthenticated: true,
              user: userData,
            );
            return;
          }
        } catch (_) {
          // If network check fails but we have cached user, maintain offline session
          if (cachedUser != null) {
            state = state.copyWith(
              isLoading: false,
              isAuthenticated: true,
              user: cachedUser,
            );
            return;
          }
        }
      }

      state = state.copyWith(isLoading: false, isAuthenticated: false, user: null);
    } catch (e) {
      state = state.copyWith(isLoading: false, isAuthenticated: false, user: null);
    }
  }

  Future<bool> login(String email, String password) async {
    state = state.copyWith(isLoading: true, errorMessage: null);
    try {
      final res = await _apiClient.post(
        ApiEndpoints.login,
        data: {'email': email.trim(), 'password': password},
      );

      if (res.statusCode == 200) {
        final data = res.data;
        Map<String, dynamic>? userData;
        String? accessToken;

        if (data is Map<String, dynamic>) {
          if (data.containsKey('user')) {
            userData = Map<String, dynamic>.from(data['user']);
          }
          if (data.containsKey('accessToken')) {
            accessToken = data['accessToken'] as String;
          }
        }

        // If backend returned access token or user info
        if (accessToken != null) {
          await _storage.saveTokens(accessToken: accessToken);
        } else {
          // Store session indicator
          await _storage.saveTokens(accessToken: 'session_active_${DateTime.now().millisecondsSinceEpoch}');
        }

        if (userData != null) {
          await _storage.saveUser(userData);
        } else {
          // Fetch user profile from /auth/me if user object wasn't in response body
          final meRes = await _apiClient.get(ApiEndpoints.me);
          if (meRes.statusCode == 200 && meRes.data != null) {
            userData = Map<String, dynamic>.from(meRes.data);
            await _storage.saveUser(userData);
          }
        }

        state = state.copyWith(
          isLoading: false,
          isAuthenticated: true,
          user: userData,
        );
        return true;
      }
      state = state.copyWith(isLoading: false, errorMessage: 'Login failed');
      return false;
    } on ApiException catch (e) {
      state = state.copyWith(isLoading: false, errorMessage: e.message);
      return false;
    } catch (e) {
      state = state.copyWith(isLoading: false, errorMessage: 'An unexpected error occurred');
      return false;
    }
  }

  Future<bool> register({
    required String name,
    required String email,
    required String password,
    String? phone,
  }) async {
    state = state.copyWith(isLoading: true, errorMessage: null);
    try {
      final res = await _apiClient.post(
        ApiEndpoints.register,
        data: {
          'name': name.trim(),
          'email': email.trim(),
          'password': password,
          'phone': phone?.trim(),
        },
      );

      if (res.statusCode == 200 || res.statusCode == 201) {
        final data = res.data;
        Map<String, dynamic>? userData;
        String? accessToken;

        if (data is Map<String, dynamic>) {
          if (data.containsKey('user')) userData = Map<String, dynamic>.from(data['user']);
          if (data.containsKey('accessToken')) accessToken = data['accessToken'] as String;
        }

        if (accessToken != null) {
          await _storage.saveTokens(accessToken: accessToken);
        } else {
          await _storage.saveTokens(accessToken: 'session_active_${DateTime.now().millisecondsSinceEpoch}');
        }

        if (userData != null) {
          await _storage.saveUser(userData);
        }

        state = state.copyWith(
          isLoading: false,
          isAuthenticated: true,
          user: userData,
        );
        return true;
      }
      state = state.copyWith(isLoading: false, errorMessage: 'Registration failed');
      return false;
    } on ApiException catch (e) {
      state = state.copyWith(isLoading: false, errorMessage: e.message);
      return false;
    } catch (e) {
      state = state.copyWith(isLoading: false, errorMessage: 'Registration error');
      return false;
    }
  }

  Future<void> logout() async {
    state = state.copyWith(isLoading: true);
    try {
      await _apiClient.post(ApiEndpoints.logout);
    } catch (_) {}
    await _storage.clearAuthData();
    state = const AuthState(isLoading: false, isAuthenticated: false, user: null);
  }

  void clearError() {
    state = state.copyWith(errorMessage: null);
  }
}
