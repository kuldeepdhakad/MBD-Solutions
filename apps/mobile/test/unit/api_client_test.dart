import 'package:flutter_test/flutter_test.dart';
import 'package:mbd_mobile/core/api/api_client.dart';
import 'package:mbd_mobile/core/config/app_config.dart';

void main() {
  group('ApiClient Tests', () {
    late ApiClient apiClient;

    setUp(() {
      apiClient = ApiClient();
    });

    test('Default base URL matches AppConfig', () {
      expect(apiClient.dio.options.baseUrl, AppConfig.baseUrl);
    });

    test('Updating Base URL updates Dio options', () {
      const newUrl = 'http://192.168.1.100:3000/api';
      apiClient.updateBaseUrl(newUrl);
      expect(apiClient.dio.options.baseUrl, newUrl);
    });

    test('ApiException formats error message correctly', () {
      final exception = ApiException('Invalid email or password', 401);
      expect(exception.message, 'Invalid email or password');
      expect(exception.statusCode, 401);
      expect(exception.toString(), 'Invalid email or password');
    });
  });
}
