# FUMÉ Mobile App

Flutter mobile app for FumeRecycle - B2B vape recycling & incentive platform.

## Features

- **Login**: Email/password authentication via Supabase
- **Dashboard**: View accumulated points, recycling milestones
- **QR Scanner**: Scan store QR codes to redeem rewards or recycle vapes
- **Profile**: View user info, points history, logout

## Setup

1. **Install Flutter**:
   ```bash
   # macOS
   brew install flutter
   
   # Verify installation
   flutter doctor
   ```

2. **Get Dependencies**:
   ```bash
   cd mobile
   flutter pub get
   ```

3. **Configure Supabase**:
   - Credentials are already set in `lib/config/supabase_config.dart`
   - Or set via environment: `SUPABASE_URL`, `SUPABASE_ANON_KEY`

4. **Run App**:
   ```bash
   # iOS Simulator
   flutter run
   
   # Android Emulator
   flutter run
   
   # Specific device
   flutter devices
   flutter run -d <device-id>
   ```

## Project Structure

```
lib/
├── main.dart                 # Entry point + auth wrapper
├── config/
│   └── supabase_config.dart # Supabase credentials
├── models/
│   └── profile.dart         # User profile model
├── screens/
│   ├── auth/
│   │   └── login_screen.dart
│   ├── home/
│   │   └── home_screen.dart
│   ├── profile/
│   │   └── profile_screen.dart
│   └── qr/
│       └── qr_scanner_screen.dart
├── services/
│   └── supabase/
│       └── supabase_service.dart
└── widgets/                 # Reusable components
```

## Key Dependencies

- `supabase_flutter: ^2.0.0` - Supabase client + auth
- `mobile_scanner: ^3.5.5` - QR code scanning
- `provider: ^6.1.1` - State management

## Branding

**FUMÉ Logo Styling**:
- F: Dark gray (#212121)
- U: Medium gray (#616161)
- M: Light gray (#757575)
- É: Brand blue (#2563EB)

**Colors**:
- Primary: Blue `#2563EB`
- Secondary: Green `#10B981`

## Development

**Build APK (Android)**:
```bash
flutter build apk --release
```

**Build IPA (iOS)**:
```bash
flutter build ios --release
```

**Hot Reload**:
Press `r` in terminal while app is running

**Hot Restart**:
Press `R` in terminal while app is running
