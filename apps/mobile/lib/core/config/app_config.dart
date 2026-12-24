import 'package:flutter/foundation.dart';

class AppConfig {
  static const String appName = 'MBD Solutions';
  static const String appVersion = '1.0.0';

  // Default Base URL for API requests. Can be changed per environment.
  static String baseUrl = defaultTargetPlatform == TargetPlatform.android
      ? 'http://10.0.2.2:3000/api'
      : 'http://localhost:3000/api';
  static const String fallbackWebUrl = 'https://monbaidhakad.in';

  static const int connectTimeoutMs = 15000;
  static const int receiveTimeoutMs = 15000;

  // Support Contacts
  static const String supportPhone = '+916263478403';
  static const String supportEmail = 'contact@monbaidhakad.in';
  static const String whatsappNumber = '916263478403';
}
