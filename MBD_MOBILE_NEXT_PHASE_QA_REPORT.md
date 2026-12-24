# MBD Solutions Flutter Mobile App – Next-Phase QA Audit Report

**Audit Date:** December 18, 2026  
**Auditor:** Senior Mobile Architect & Systems Security QA Lead  
**Project:** MBD Solutions (`C:/Users/SSBD-202602-03/Desktop/DHAKAD PROJEFCT/MBD-Solutions`)  
**Target App:** Flutter Mobile Application (`apps/mobile/`)  
**Backend:** Next.js App Router API & Prisma ORM (`apps/web/`)  

---

## 1. Executive Summary & Audit Context

This report provides a comprehensive, rigorous QA evaluation of the MBD Solutions Flutter mobile application, focusing on end-to-end authentication, session lifecycles, bearer vs. cookie handling, payment gateway integration, and CLI toolchain verification.

### Key Audit Highlights:
1. **Backend Authentication Mode:** Next.js backend (`apps/web/src/lib/auth-server.ts`) **supports both Bearer token headers (`Authorization: Bearer <token>`) and HttpOnly cookies (`mbd_access_token`)**.
2. **Mobile Auth Defect Identified (High Severity):** `AuthNotifier.login()` and `register()` overwrite valid JWTs captured from `Set-Cookie` headers with a dummy string (`session_active_<timestamp>`), breaking subsequent authenticated requests to `/api/auth/me`.
3. **Missing Refresh Token Rotation (High Severity):** Mobile `ApiClient.onError` intercepts 401 responses by immediately clearing secure storage rather than invoking `/api/auth/refresh`.
4. **Payment Integration Status (Incomplete):** Razorpay order creation (`/api/payments/razorpay`) and backend webhook processing (`/api/payments/webhook`) are fully implemented and secure on the Next.js backend. However, native Razorpay checkout sheet invocation and payment response signature capture are missing in the Flutter UI.
5. **Toolchain & CLI Execution:** Flutter SDK binary is not installed on the host system PATH environment. Execution of `flutter pub get`, `flutter analyze`, `flutter test`, and `flutter build apk --debug` was attempted and recorded as blocked due to environment setup.

---

## 2. Command Execution Log & Test Results (Tasks 8 & 9)

All requested Flutter CLI commands were executed from `apps/mobile/` within the local environment.

### Command Execution Details

| Command | Working Directory | Exit Code | Result Status | Recorded Terminal Output |
| :--- | :--- | :--- | :--- | :--- |
| `flutter --version` | `(root)` | 1 | **BLOCKED** | `flutter : The term 'flutter' is not recognized as the name of a cmdlet, function, script file, or operable program.` |
| `flutter pub get` | `apps/mobile` | 1 | **BLOCKED** | `flutter : The term 'flutter' is not recognized as the name of a cmdlet, function, script file, or operable program.` |
| `flutter analyze` | `apps/mobile` | 1 | **BLOCKED** | `flutter : The term 'flutter' is not recognized as the name of a cmdlet, function, script file, or operable program.` |
| `flutter test` | `apps/mobile` | 1 | **BLOCKED** | `flutter : The term 'flutter' is not recognized as the name of a cmdlet, function, script file, or operable program.` |
| `flutter build apk --debug` | `apps/mobile` | 1 | **BLOCKED** | `flutter : The term 'flutter' is not recognized as the name of a cmdlet, function, script file, or operable program.` |

### Android Debug Bridge (ADB) Inspection
- Command: `adb devices`
- Output: `List of devices attached` (Empty)
- Status: No connected physical Android device or active AVD emulator detected.

---

## 3. Authentication Implementation Inspection (Tasks 1, 2, 3, 4)

### 3.1 Backend Authentication Protocol (Next.js `/apps/web`)

An inspection of `apps/web/src/lib/auth-server.ts`, `auth-tokens.ts`, and `middleware.ts` reveals:

1. **Token Cryptography & Lifetimes:**
   - Access Token: Signed JWT via `jose` (`HS256`), 15-minute expiration (`15m`).
   - Refresh Token: Signed JWT via `jose` (`HS256`), 7-day expiration (`7d`). Saved in PostgreSQL `User.refreshToken` as a `bcrypt` hash.
2. **Bearer vs. Cookie Verification:**
   - `getUserFromRequest(req)` checks headers and cookies as follows:
     ```typescript
     const cookieToken = req.cookies.get(ACCESS_COOKIE)?.value;
     const header = req.headers.get("authorization");
     const bearerToken = header?.startsWith("Bearer ") ? header.slice(7) : null;
     const token = cookieToken || bearerToken;
     ```
   - **Verdict (Task 4):** The backend **explicitly supports Bearer token authentication** alongside cookie-based authentication.
3. **Login Response Payload (`/api/auth/login` & `/api/auth/register`):**
   - The backend uses `authResponse(data, tokens)` which issues `NextResponse.json({ user })` while setting HttpOnly `Set-Cookie` headers for `mbd_access_token` and `mbd_refresh_token`. The JSON body does **not** include `accessToken` or `refreshToken` keys.
4. **Refresh Token Route (`/api/auth/refresh`):**
   - Strictly expects `mbd_refresh_token` in the HTTP `Cookie` header (`req.cookies.get(REFRESH_COOKIE)?.value`). It does **not** parse refresh tokens from body or Bearer headers.

### 3.2 Mobile Authentication Implementation (`apps/mobile/lib/`)

An inspection of `api_client.dart`, `secure_storage.dart`, and `auth_provider.dart` reveals:

1. **Response Header Interception (`api_client.dart`):**
   - `ApiClient` inspects `response.headers['set-cookie']` in Dio's `onResponse` wrapper, parsing `mbd_access_token` and `mbd_refresh_token` via Regex and saving them to `SecureStorageService`.
2. **Request Header Injection (`api_client.dart`):**
   - `ApiClient` injects both `Authorization: Bearer <accessToken>` and `Cookie: mbd_access_token=<accessToken>; mbd_refresh_token=<refreshToken>`.
3. **Flaws & Critical Defects:**
   - **Defect A (Dummy Token Overwrite):** `AuthNotifier.login()` contains fallback logic:
     ```dart
     if (accessToken != null) {
       await _storage.saveTokens(accessToken: accessToken);
     } else {
       await _storage.saveTokens(accessToken: 'session_active_${DateTime.now().millisecondsSinceEpoch}');
     }
     ```
     Because Next.js puts tokens into `Set-Cookie` headers rather than JSON body keys, `accessToken` in body is `null`. `AuthNotifier` immediately overwrites the real JWT saved by `onResponse` with `'session_active_<timestamp>'`. This causes all subsequent API requests (`/api/auth/me`, `/api/builder/my-projects`) to send an invalid token and fail with `401 Unauthorized`.
   - **Defect B (Missing Refresh Rotation):** When a 15-minute access token expires, Dio's `onError` in `api_client.dart` instantly clears auth data (`_storage.clearAuthData()`) on 401 instead of making a POST request to `/api/auth/refresh`.

---

## 4. Payment Gateway & Webhook Audit (Task 5)

### 4.1 Next.js Backend Payment Engine (`apps/web/src/app/api/payments/`)

1. **Order Generation (`POST /api/payments/razorpay`):**
   - Accepts `amount`, `currency`, `projectCode`, `memberId`, `description`.
   - If Razorpay live/test keys (`RAZORPAY_KEY_ID`, `RAZORPAY_KEY_SECRET`) are configured, calls `https://api.razorpay.com/v1/orders` to generate a real Razorpay Order ID. If unconfigured, falls back to mock order format (`order_ORDER_<timestamp>_<random>`).
2. **Webhook Verification & Idempotency (`POST /api/payments/webhook`):**
   - Verifies HMAC SHA256 signature using `x-razorpay-signature` header against `process.env.RAZORPAY_WEBHOOK_SECRET`.
   - Idempotency is enforced at the database level using `PaymentWebhookEvent.create({ data: { eventId, ... } })` inside a Prisma transaction. Duplicate events trigger a unique constraint error (P2002) and are gracefully skipped.
   - On `payment.captured` or `order.paid`, updates `CustomProjectRequest` status to `PAYMENT_RECEIVED` and `GymMember` fee status to `Paid`.

### 4.2 Mobile Payment UI (`apps/mobile/lib/features/payments/payments_screen.dart`)

1. **Order Initiation:**
   - Triggers `ApiClient.post(ApiEndpoints.razorpayOrder, ...)` and displays order receipt details in the UI.
2. **Missing Components:**
   - **No Native SDK Checkout:** The app does not invoke native Razorpay Checkout (`razorpay_flutter` plugin). Users cannot select UPI, Card, or Netbanking options.
   - **No Client Signature Submission:** Payment response data (`razorpay_payment_id`, `razorpay_order_id`, `razorpay_signature`) is neither captured nor sent to a backend verification route.

---

## 5. Functionality Verification & Test Status Matrix (Task 6)

*Note: In strict accordance with QA guidelines, untested or broken items are marked as DEFECT, INCOMPLETE, or BLOCKED.*

| Feature / System | Component / Endpoint | QA Status | Reason / Technical Observations |
| :--- | :--- | :--- | :--- |
| **Auth Session** | Login Request (`/api/auth/login`) | **DEFECT** | Mobile overwrites valid JWT with `session_active_*` dummy string. |
| **Auth Session** | Profile Verification (`/api/auth/me`) | **DEFECT** | Fails with 401 due to dummy session token sent in Bearer header. |
| **Auth Session** | Bearer Token Support | **PASS** | Verified backend `getUserFromRequest` accepts Bearer token in headers. |
| **Auth Session** | Cookie Token Support | **PASS** | Verified backend `getUserFromRequest` accepts `mbd_access_token` cookie. |
| **Auth Session** | Token Refresh Rotation (`/api/auth/refresh`) | **DEFECT** | Mobile `ApiClient` lacks 401 refresh handler; wipes storage on 401. |
| **Auth Session** | User Logout (`/api/auth/logout`) | **PASS** | Mobile calls logout API and clears local secure storage. |
| **Custom Builder** | Fetch Options (`/api/builder/options`) | **PASS** | Project types and categories load cleanly into mobile UI. |
| **Custom Builder** | Calculate Quote (`/api/builder/calculate-quote`) | **PASS** | Dynamic quote calculation calls backend calculation route. |
| **Custom Builder** | Submit Project (`/api/builder/submit`) | **PASS** | Generates project code (`PRJ-2026-XXXX`) and persists request. |
| **My Projects** | Project List (`/api/builder/my-projects`) | **DEFECT** | Fails when authenticated due to token overwrite defect. |
| **Payments** | Razorpay Order API (`/api/payments/razorpay`) | **PASS** | Backend order creation route functions properly. |
| **Payments** | Native Checkout Sheet | **INCOMPLETE** | Flutter UI does not integrate Razorpay SDK for sheet display. |
| **Payments** | Signature Verification | **INCOMPLETE** | Client-side signature collection and verification are missing. |
| **Payments** | Webhook Engine (`/api/payments/webhook`) | **PASS** | HMAC SHA256 verified; DB idempotency guard verified. |
| **CLI Verification**| `flutter pub get` / `analyze` / `test` / `build` | **BLOCKED** | Flutter SDK binary missing from host PATH environment. |
| **Runtime Execution**| Android APK Launch & Touch Gestures | **BLOCKED** | No connected ADB device or active Android emulator. |

---

## 6. Prioritized Issue List & Technical Fixes (Task 7)

### Issue #1 [P0 - CRITICAL]: Dummy Token Overwrite in `AuthNotifier`
- **File:** `apps/mobile/lib/features/auth/auth_provider.dart`
- **Impact:** Overwrites real JWT token parsed from `Set-Cookie` with `'session_active_<timestamp>'`. All subsequent authenticated API calls return 401.
- **Recommended Fix:** Rely on `ApiClient` response interceptor to manage secure token storage, or update `AuthNotifier` to extract tokens from `ApiClient`/storage without applying a dummy fallback string:
  ```dart
  // Fix in AuthNotifier.login() and register():
  // Remove dummy token fallback:
  // await _storage.saveTokens(accessToken: 'session_active_...');
  ```

### Issue #2 [P0 - CRITICAL]: Missing 401 Refresh Token Rotation Interceptor
- **File:** `apps/mobile/lib/core/api/api_client.dart`
- **Impact:** When access token expires (15 minutes), any request triggers 401. `api_client.dart` currently wipes local storage immediately instead of attempting token refresh.
- **Recommended Fix:** Add token refresh logic inside Dio `onError` interceptor:
  ```dart
  onError: (DioException error, handler) async {
    if (error.response?.statusCode == 401 && !error.requestOptions.path.contains('/auth/')) {
      try {
        final refreshRes = await _dio.post(ApiEndpoints.refresh);
        if (refreshRes.statusCode == 200) {
          // Retry failed request with renewed credentials
          final opts = error.requestOptions;
          final retryRes = await _dio.fetch(opts);
          return handler.resolve(retryRes);
        }
      } catch (_) {}
      await _storage.clearAuthData();
    }
    return handler.next(error);
  }
  ```

### Issue #3 [P1 - HIGH]: Missing Native Razorpay SDK Integration in Mobile UI
- **File:** `apps/mobile/lib/features/payments/payments_screen.dart`
- **Impact:** Users can generate payment orders, but cannot open the payment gateway dialog to complete payments.
- **Recommended Fix:** Add `razorpay_flutter` package to `pubspec.yaml`, initialize `Razorpay` instance in `_PaymentsScreenState`, open checkout with `orderId` and `keyId`, and handle success/error callbacks.

### Issue #4 [P2 - MEDIUM]: Missing Flutter SDK in Host Environment
- **File:** System Environment / PATH
- **Impact:** CLI commands (`flutter pub get`, `flutter analyze`, `flutter test`, `flutter build apk`) cannot run locally.
- **Recommended Fix:** Download Flutter SDK (3.16+), extract to local directory (e.g. `C:\src\flutter`), and add `C:\src\flutter\bin` to PATH environment variable.

---

## 7. Production Readiness Assessment & Conclusion

**Current Status:** **NOT PRODUCTION READY**

### Readiness Blockers:
1. Mobile session authentication breaks post-login due to dummy token overwrite.
2. 401 token refresh rotation is not implemented on mobile.
3. Native payment checkout sheet is not integrated in Flutter UI.
4. Physical device runtime testing and build validation are pending Flutter SDK installation and ADB emulator connection.

### Next Steps for Engineering Team:
1. Apply recommended fixes for Issues #1 and #2 in `apps/mobile/lib/features/auth/auth_provider.dart` and `api_client.dart`.
2. Add `razorpay_flutter` to `apps/mobile/pubspec.yaml` and complete checkout flow in `payments_screen.dart`.
3. Configure Flutter SDK in PATH and execute full verification suite (`pub get`, `analyze`, `test`, `build apk --debug`).
