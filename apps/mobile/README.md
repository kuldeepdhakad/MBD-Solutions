# MBD Solutions - Standalone Flutter Mobile Application

A production-quality standalone Android and iOS Flutter application for MBD Solutions, providing seamless access to MBD's product catalog (DoctorCare Pro, FitZone Pro, FoodHub SaaS, Enterprise ERP), an interactive Custom Project Builder with real-time Quotation calculation, milestone tracking, payments, and developer support.

---

## Key Features

- **Genuine Flutter Application**: Built with standard Flutter Material 3 widgets—no WebViews, PWAs, or embedded website frames.
- **Brand Identity**: Dark navy (`#071B4D` / `#060E20`) & gold accent design system reusing authentic MBD Solutions logo assets.
- **Authentication & Session Persistence**:
  - Email & Password Login / Registration.
  - Session restoration via `FlutterSecureStorage` and `SharedPreferences`.
  - Supports HttpOnly cookies and `Authorization: Bearer <token>` authorization headers.
- **Home Dashboard**: Quick action shortcuts, active project indicators, featured SaaS products, and service catalog.
- **Product Catalog**: High-definition details for DoctorCare Pro, FitZone Pro, FoodHub, and Enterprise ERP.
- **Service Showcase**: Mobile App Dev, Web Portals, ERP Systems, and CRM Automations.
- **Interactive Project Builder**:
  - 3-step configuration wizard (Project Type selection, Module selection, Client specs).
  - Integrates backend API `/api/builder/calculate-quote` for live price and delivery estimate calculations.
  - Submits custom requirements directly to `/api/builder/submit` generating unique project codes (e.g. `PRJ-2026-XXXX`).
- **My Projects & Milestones**:
  - Live milestone progress tracking (`COMPLETED`, `IN_PROGRESS`, `PENDING`).
  - Access deliverables and developer activity logs.
- **Payments & Billing**:
  - Initiates payment orders via `/api/payments/razorpay` backend integration.
  - No payment secret keys stored client-side.
- **Customer Support**:
  - Submit direct support requests via `/api/contacts`.
  - Quick action links for WhatsApp chat, phone calls, and email.

---

## Architecture & Codebase Structure

```
apps/mobile/
├── android/                  # Android Native Gradle configuration
├── ios/                      # iOS Native Xcode configuration
├── assets/
│   ├── images/               # Authentic MBD logo PNGs and brand graphics
│   └── icons/                # App icon assets
├── lib/
│   ├── main.dart             # Application entry point with ProviderScope
│   ├── app/
│   │   └── app.dart          # MaterialApp configuration & theme setup
│   ├── core/
│   │   ├── api/              # ApiClient (Dio), ApiEndpoints, Error Mapping
│   │   ├── config/           # AppConfig (Base URL, Support numbers)
│   │   ├── routing/          # AppRouter (GoRouter configuration)
│   │   ├── storage/          # SecureStorageService (Tokens & User cache)
│   │   ├── theme/            # AppTheme, AppColors (Dark Navy & Gold)
│   │   └── widgets/          # CustomButton, CustomTextField, CustomCard, StatusBadge, LoadingOverlay
│   └── features/
│       ├── splash/           # Splash screen with logo animation & session restore
│       ├── onboarding/       # 3-page interactive onboarding slider
│       ├── auth/             # Login, Register, Forgot Password, AuthNotifier
│       ├── home/             # Executive Home Dashboard
│       ├── products/         # Turnkey Products catalog & detail screens
│       ├── services/         # Engineering services directory & detail screens
│       ├── builder/          # Custom Project Builder wizard & Quote summary screen
│       ├── projects/         # My Projects list & milestone tracking screen
│       ├── payments/         # Payments order creation & history
│       ├── profile/          # User profile management & API base URL config
│       ├── support/          # Contact form, WhatsApp, phone, email & FAQs
│       └── shell/            # Main Shell with Bottom Navigation Bar
└── test/
    ├── unit/                 # ApiClient, BuilderQuote, and Auth state unit tests
    └── widget/               # SplashScreen and UI Primitives widget tests
```

---

## Local Setup & Run Instructions

### Prerequisites
1. **Flutter SDK** (>= 3.16.0) installed and added to PATH.
2. **Android Studio / Xcode** for Android / iOS build tools.
3. Node.js backend running at `http://localhost:3000` (or set custom host via Settings).

### Running the Application

1. Open a terminal in `apps/mobile`:
   ```bash
   cd apps/mobile
   ```

2. Fetch dependencies:
   ```bash
   flutter pub get
   ```

3. Run automated unit and widget tests:
   ```bash
   flutter test
   ```

4. Launch application on emulator or physical device:
   ```bash
   flutter run
   ```

5. Generate Android APK:
   ```bash
   flutter build apk --release
   ```

---

## Backend API Endpoints Integrated

- `POST /api/auth/login` - User authentication.
- `POST /api/auth/register` - New user account creation.
- `GET /api/auth/me` - User profile session verification.
- `POST /api/auth/logout` - Clear user session.
- `GET /api/products` - Fetch published turnkey product catalog.
- `GET /api/services` - Fetch published engineering services catalog.
- `GET /api/builder/options` - Fetch project types, modules, and categories.
- `POST /api/builder/calculate-quote` - Dynamic dynamic quotation calculation.
- `POST /api/builder/submit` - Custom project requirement submission.
- `GET /api/builder/my-projects` - Fetch customer project requests & milestone logs.
- `POST /api/payments/razorpay` - Generate secure Razorpay payment order.
- `POST /api/contacts` - Send customer support request.
