# 📱 Building Mesh Chat for Multiple Devices

## Quick Start - Build & Deploy

### 1. Install EAS CLI (if not already installed)
```bash
npm install -g @expo/eas-cli
```

### 2. Login to Expo
```bash
eas login
```

### 3. Configure Project
```bash
eas build:configure
```

### 4. Build for Android (APK for easy distribution)
```bash
# Development build (for testing)
eas build --platform android --profile development

# Production build (for distribution)
eas build --platform android --profile production
```

### 5. Build for iOS (if you have Apple Developer account)
```bash
# Development build
eas build --platform ios --profile development

# Production build
eas build --platform ios --profile production
```

## Alternative: Local Development Builds

### For Android (requires Android Studio)
```bash
# Create development build
npx expo run:android

# Or build APK locally
npx expo build:android --type apk
```

### For iOS (requires Xcode on macOS)
```bash
# Create development build
npx expo run:ios

# Or build for device
npx expo build:ios
```

## Testing Mesh Functionality

### What to Test:
1. **Peer Discovery**: 
   - Install app on 2+ devices
   - Go to "Mesh" tab
   - Tap "Start Discovery"
   - Verify devices appear in peer list

2. **Mesh Connection**:
   - Tap "Connect to Mesh"
   - Check connection status indicators
   - Verify peer count updates

3. **Message Exchange**:
   - Send messages in "Chat" tab
   - Verify messages appear on other devices
   - Test both BROADCAST and SECURE modes

4. **Security Features**:
   - Go to "Security" tab
   - Test encryption functionality
   - Verify message storage
   - Check peer key management

5. **Offline Capability**:
   - Turn off WiFi/cellular on all devices
   - Verify mesh still works via Bluetooth simulation
   - Test message persistence

### Expected Behavior:
- **Mock Mode**: Currently uses simulated Bluetooth/WiFi
- **Peer Discovery**: Automatic simulation of nearby devices
- **Message Routing**: Full mesh propagation with duplicate prevention
- **Encryption**: End-to-end encryption for secure messages
- **Storage**: All messages persist locally

## Production Deployment Notes

### Current Status:
✅ **UI Layer**: Complete React Native interface
✅ **Mesh Logic**: Full routing and propagation system  
✅ **Security**: End-to-end encryption and key management
✅ **Storage**: Message persistence and peer database
⚠️ **Communication**: Mock implementations (Expo compatible)

### For Real Hardware Testing:
To enable actual Bluetooth/WiFi Direct:
1. Switch to bare React Native workflow (`expo eject`)
2. Install native modules:
   - `react-native-ble-manager`
   - `react-native-wifi-p2p`
3. Replace mock implementations in:
   - `mesh/BluetoothHandler.ts`
   - `mesh/WiFiHandler.ts`
4. Configure native permissions and linking

### Distribution Options:

#### 1. Internal Testing (Recommended)
```bash
# Build APK for Android
eas build --platform android --profile preview

# Share APK file directly with testers
```

#### 2. TestFlight (iOS)
```bash
# Build for TestFlight
eas build --platform ios --profile preview
eas submit --platform ios
```

#### 3. Google Play Internal Testing
```bash
# Build AAB for Play Store
eas build --platform android --profile production
eas submit --platform android
```

## Troubleshooting

### Common Issues:

1. **Build Fails**:
   - Check `eas.json` configuration
   - Verify all dependencies are installed
   - Run `expo doctor` to check setup

2. **App Crashes on Device**:
   - Check device logs: `adb logcat` (Android) or Xcode Console (iOS)
   - Verify all required permissions are granted
   - Test on different device models

3. **Mesh Not Working**:
   - Remember: Currently using mock implementations
   - Check console logs for simulation messages
   - Verify app is running on multiple devices

4. **Performance Issues**:
   - Enable Hermes engine for Android
   - Optimize bundle size with `expo-optimize`
   - Test on lower-end devices

## Device Requirements

### Minimum Requirements:
- **Android**: API level 21+ (Android 5.0+)
- **iOS**: iOS 13.0+
- **RAM**: 2GB+ recommended
- **Storage**: 100MB+ free space

### Recommended for Testing:
- **Multiple Devices**: 2-5 devices for mesh testing
- **Different Platforms**: Mix of Android and iOS
- **Various Models**: Test on different screen sizes and performance levels

## Next Steps

1. **Build and Install**: Create builds for your test devices
2. **Multi-Device Testing**: Install on 2+ devices and test mesh functionality
3. **Performance Testing**: Test with different numbers of connected peers
4. **Real Hardware**: Consider ejecting to bare React Native for actual Bluetooth/WiFi
5. **Production**: Deploy to app stores for wider testing

The app is ready for comprehensive testing across multiple devices! 🚀