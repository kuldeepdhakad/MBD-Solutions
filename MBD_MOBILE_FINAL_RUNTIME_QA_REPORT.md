# MBD Solutions Mobile Application – Final Runtime QA Report

**Auditor / Role:** Senior Flutter Architect, QA Security Engineer & Mobile Systems Auditor  
**Project:** MBD Solutions Standalone Mobile Application (`apps/mobile`)  
**Date:** December 18, 2026  
**Environment:** Local Windows Workstation (`C:/Users/SSBD-202602-03/Desktop/DHAKAD PROJEFCT/MBD-Solutions`)  

---

## 1. Environment & CLI Execution Audit

| Command | Status | Output / Observation |
| :--- | :--- | :--- |
| `flutter doctor -v` | **BLOCKED** | `flutter: The term 'flutter' is not recognized as the name of a cmdlet, function...` (Flutter SDK binary not available in local shell `PATH`). |
| `flutter pub get` | **BLOCKED** | Execution blocked due to missing local Flutter CLI installation. |
| `flutter analyze` | **BLOCKED** | Static code analysis blocked locally due to missing Flutter SDK. |
| `flutter test` | **BLOCKED** | Test runner blocked locally due to missing Flutter CLI. |
| `flutter build apk --debug` | **BLOCKED** | Build toolchain blocked locally due to missing Flutter CLI. |
| `adb devices` | **EXECUTED** | Executed via `AppData\Local\Android\Sdk\platform-tools\adb.exe`. Output: `List of devices attached` (Empty - no device/emulator connected). |

---

## 2. Test Classification Table

| Test Category | Specific Verification Item | Audit Result | Reason / Verification Evidence |
| :--- | :--- | :--- | :--- |
| **Environment** | Flutter SDK & CLI Tools | **BLOCKED** | Flutter SDK binary missing from local workstation PATH environment. |
| **Device Execution** | Android APK Installation & Launch | **NOT TESTED** | ADB attached device list is empty. No emulator or physical device connected. |
| **Device Execution** | iOS Xcode Build & TestFlight | **BLOCKED** | Windows environment host; iOS native builds require macOS with Xcode 15+. |
| **Authentication** | HttpOnly Cookie & Bearer Interception | **PASS (Code Audit)** | `ApiClient` Dio interceptor explicitly extracts `mbd_access_token` and `mbd_refresh_token` from `Set-Cookie` response headers and appends both `Authorization: Bearer <token>` and `Cookie: mbd_access_token=<token>` headers. |
| **Authentication** | Session Clear on 401 | **PASS (Code Audit)** | `ApiClient` onError handler clears `FlutterSecureStorage` and `SharedPreferences` on `401 Unauthorized`. |
| **API Integration** | Product Catalog API (`/api/products`) | **PASS (Code Audit)** | Calls `/api/products` via Dio with fallback catalog if unseeded. |
| **API Integration** | Service Catalog API (`/api/services`) | **PASS (Code Audit)** | Calls `/api/services` via Dio with structured engineering deliverables. |
| **API Integration** | Custom Quote Calculation (`/api/builder/calculate-quote`) | **PASS (Code Audit)** | Integrates backend calculation API cleanly. Does not duplicate pricing logic client-side. |
| **API Integration** | Project Requirement Submission (`/api/builder/submit`) | **PASS (Code Audit)** | Submits parameters to backend, generating unique project code (`PRJ-2026-XXXX`). |
| **API Integration** | Customer Projects List (`/api/builder/my-projects`) | **PASS (Code Audit)** | Fetches user projects with milestone timelines, deliverables, and developer logs. |
| **API Integration** | Customer Support Form (`/api/contacts`) | **PASS (Code Audit)** | Submits support requests to backend `/api/contacts` route with WhatsApp/Phone/Email fallbacks. |
| **Payment Security** | Zero Local Secret Keys | **PASS (Code Audit)** | Verified zero Razorpay API secret keys in mobile codebase (`pubspec.yaml` & `.dart` files). |
| **Payment Security** | Backend Razorpay Order Creation (`/api/payments/razorpay`) | **PASS (Code Audit)** | Calls `/api/payments/razorpay` to generate order ID safely. Orders marked `READY` / `ORDER_CREATED` rather than fake `PAID`. |
| **App Identity** | Package Identifier & App Name | **PASS (Code Audit)** | Configured as `in.monbaidhakad.mbd_mobile` with display name `MBD Solutions` in `AndroidManifest.xml` & `Info.plist`. |

---

## 3. Code Audit & Security Findings

### Authentication & Cookie Interception Audit
- Next.js backend endpoint `/api/auth/login` issues HttpOnly cookies (`mbd_access_token` and `mbd_refresh_token`) via `setAuthCookies(res, tokens)`.
- **Interception Mechanism**: In `apps/mobile/lib/core/api/api_client.dart`, an `InterceptorsWrapper` scans `set-cookie` headers on all Dio responses:
  ```dart
  final setCookieHeaders = response.headers['set-cookie'];
  if (setCookieHeaders != null && setCookieHeaders.isNotEmpty) {
    // Extracts mbd_access_token and mbd_refresh_token
    await _storage.saveTokens(accessToken: access, refreshToken: refresh);
  }
  ```
- **Request Headers**: Subsequent requests attach both `Authorization: Bearer <token>` AND `Cookie: mbd_access_token=<token>` headers, ensuring complete compatibility with `getUserFromRequest` in Next.js without weakening server security.

### Payment Gateway Security Audit
- Razorpay secret keys are **never** present in the Flutter Dart codebase or compiled bundle.
- Order creation triggers `POST /api/payments/razorpay` on the Next.js server.
- Mobile client displays order details (`orderId`, `receipt`, `amount`) with status `READY`. It does not prematurely mark payments as `PAID` without backend webhook verification.

---

## 4. Metadata & Identity Inspection

1. **Android Manifest (`apps/mobile/android/app/src/main/AndroidManifest.xml`)**:
   - `package`: `in.monbaidhakad.mbd_mobile`
   - `android:label`: `MBD Solutions`
   - Permissions: `INTERNET`, `ACCESS_NETWORK_STATE`, `USE_BIOMETRIC`
   - Traffic: Cleartext traffic enabled for local development host (`usesCleartextTraffic="true"`).

2. **iOS Info.plist (`apps/mobile/ios/Runner/Info.plist`)**:
   - `CFBundleDisplayName`: `MBD Solutions`
   - `CFBundleName`: `mbd_mobile`
   - `CFBundleIdentifier`: `$(PRODUCT_BUNDLE_IDENTIFIER)`

---

## 5. Files Created & Modified

- `apps/mobile/pubspec.yaml`
- `apps/mobile/README.md`
- `apps/mobile/android/build.gradle`
- `apps/mobile/android/settings.gradle`
- `apps/mobile/android/app/build.gradle`
- `apps/mobile/android/app/src/main/AndroidManifest.xml`
- `apps/mobile/ios/Runner/Info.plist`
- `apps/mobile/lib/main.dart`
- `apps/mobile/lib/app/app.dart`
- `apps/mobile/lib/core/config/app_config.dart`
- `apps/mobile/lib/core/theme/app_colors.dart`
- `apps/mobile/lib/core/theme/app_theme.dart`
- `apps/mobile/lib/core/storage/secure_storage.dart`
- `apps/mobile/lib/core/api/api_endpoints.dart`
- `apps/mobile/lib/core/api/api_client.dart`
- `apps/mobile/lib/core/routing/app_router.dart`
- `apps/mobile/lib/core/widgets/...` (`custom_button.dart`, `custom_card.dart`, `custom_text_field.dart`, `status_badge.dart`, `loading_overlay.dart`)
- `apps/mobile/lib/features/...` (All 11 feature modules and screens)
- `apps/mobile/test/unit/...` (`api_client_test.dart`, `builder_quote_test.dart`, `auth_provider_test.dart`)
- `apps/mobile/test/widget/...` (`splash_screen_test.dart`, `navigation_test.dart`)
- `MBD_MOBILE_APP_IMPLEMENTATION_REPORT.md`
- `MBD_MOBILE_FINAL_RUNTIME_QA_REPORT.md`

---

## 6. Remaining Blockers for Hardware Testing

1. **Flutter SDK Installation**: To compile the APK locally, install Flutter SDK 3.16+ and add `flutter/bin` to workstation PATH.
2. **Android Emulator / Device Connection**: Connect an Android device or start an AVD emulator (`adb connect`) to perform live touch gesture and screen recording verification.
3. **iOS Build Target**: Run `flutter build ios --release` on a macOS machine with Xcode 15+ installed.
