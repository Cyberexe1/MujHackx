# 🧪 Mesh Chat Testing Guide

## 📋 Pre-Testing Checklist

### Required Setup:
- [ ] 2-5 mobile devices (Android/iOS)
- [ ] Expo Go app installed on all devices
- [ ] All devices connected to same WiFi (for development)
- [ ] QR code scanner ready

### Alternative: Built APK/IPA
- [ ] Built APK for Android devices
- [ ] Built IPA for iOS devices (requires Apple Developer account)
- [ ] Apps installed on all test devices

## 🚀 Quick Start Testing

### Method 1: Development Testing (Expo Go)
```bash
# Start development server
npm run dev

# Scan QR code on all devices
# Open Expo Go app and scan the QR code displayed in terminal
```

### Method 2: Production Testing (Built Apps)
```bash
# Build for Android
npm run build:android

# Build for iOS (requires Apple Developer account)
npm run build:ios

# Install built apps on devices
```

## 🔍 Testing Scenarios

### 1. Basic App Functionality ✅

**Test Steps:**
1. Launch app on Device 1
2. Navigate through all tabs: Home → Chat → Mesh → Security → Settings
3. Verify all screens load without crashes
4. Check device information in Mesh tab

**Expected Results:**
- All tabs accessible
- No crashes or errors
- Device info displays correctly
- UI responsive and smooth

### 2. Mesh Network Simulation 🌐

**Test Steps:**
1. Open "Mesh" tab on Device 1
2. Tap "Start Discovery"
3. Wait 2-3 seconds for peer discovery
4. Tap "Connect to Mesh"
5. Verify connection status changes

**Expected Results:**
- Peer discovery shows simulated devices
- Connection status shows "Connected"
- Peer count increases (2-3 peers)
- Status indicators turn green

### 3. Message Exchange 💬

**Test Steps:**
1. Open "Chat" tab on Device 1
2. Type message: "Hello from Device 1"
3. Send message
4. Open app on Device 2
5. Check if message appears (simulated)

**Expected Results:**
- Message sends successfully
- Message appears in chat history
- Timestamp shows correctly
- Message persists after app restart

### 4. Broadcast vs Secure Modes 🔒

**Test Steps:**
1. Toggle between BROADCAST and SECURE modes
2. Send messages in both modes
3. Verify mode indicator changes
4. Check message encryption status

**Expected Results:**
- Mode toggle works smoothly
- SECURE messages show lock icon
- BROADCAST messages visible to all
- Mode persists between sessions

### 5. Security Features 🛡️

**Test Steps:**
1. Open "Security" tab
2. Tap "Test Encryption"
3. Tap "Generate New Keys"
4. Tap "Add Test Data"
5. Check statistics update

**Expected Results:**
- Encryption test passes
- New keys generated successfully
- Test data added to database
- Statistics reflect changes

### 6. Data Persistence 💾

**Test Steps:**
1. Send several messages
2. Close app completely
3. Reopen app
4. Check if messages persist
5. Verify settings maintained

**Expected Results:**
- All messages preserved
- Chat history intact
- Settings unchanged
- Device info consistent

### 7. Multi-Device Simulation 📱📱

**Test Steps:**
1. Install app on 3+ devices
2. Start mesh discovery on all devices
3. Connect to mesh on all devices
4. Send messages from different devices
5. Verify mesh propagation simulation

**Expected Results:**
- All devices show connected status
- Simulated messages appear on all devices
- Peer lists show other devices
- Mesh statistics update correctly

## 🐛 Common Issues & Solutions

### Issue: App Crashes on Launch
**Solutions:**
- Clear Expo cache: `expo r -c`
- Restart development server
- Check device compatibility (iOS 13+, Android 5.0+)
- Verify all dependencies installed

### Issue: QR Code Won't Scan
**Solutions:**
- Ensure devices on same WiFi network
- Try manual URL entry in Expo Go
- Check firewall settings
- Use tunnel mode: `expo start --tunnel`

### Issue: Messages Not Appearing
**Solutions:**
- Remember: Currently using mock simulation
- Check console logs for simulation messages
- Verify mesh connection status
- Restart discovery process

### Issue: Performance Problems
**Solutions:**
- Test on newer devices (2GB+ RAM)
- Close other apps
- Check device storage space
- Monitor memory usage

## 📊 Performance Benchmarks

### Expected Performance:
- **App Launch**: < 3 seconds
- **Tab Navigation**: < 500ms
- **Message Send**: < 1 second
- **Peer Discovery**: 2-3 seconds (simulated)
- **Memory Usage**: < 150MB
- **Storage Usage**: < 50MB

### Performance Testing:
1. Monitor app launch time
2. Test tab switching responsiveness
3. Send 50+ messages and check performance
4. Leave app running for 30+ minutes
5. Check memory leaks and crashes

## 🔬 Advanced Testing

### Stress Testing:
1. Send 100+ messages rapidly
2. Toggle modes frequently
3. Start/stop discovery repeatedly
4. Fill database with test data
5. Test with low device storage

### Edge Cases:
1. Test with airplane mode on/off
2. Test during phone calls
3. Test with low battery
4. Test with other Bluetooth apps running
5. Test app backgrounding/foregrounding

### Network Conditions:
1. Test with WiFi only
2. Test with cellular only
3. Test with no internet connection
4. Test with poor signal strength
5. Test switching between networks

## 📈 Success Metrics

### Functional Requirements:
- [ ] App launches successfully on all devices
- [ ] All tabs accessible and functional
- [ ] Messages send and receive (simulated)
- [ ] Mesh connection simulation works
- [ ] Security features operational
- [ ] Data persists correctly

### Performance Requirements:
- [ ] Smooth UI interactions (60fps)
- [ ] Fast message sending (< 1s)
- [ ] Efficient memory usage (< 150MB)
- [ ] No crashes during normal use
- [ ] Battery usage reasonable

### User Experience:
- [ ] Intuitive navigation
- [ ] Clear status indicators
- [ ] Helpful error messages
- [ ] Consistent design language
- [ ] Accessible to all users

## 🚀 Next Steps After Testing

### If Tests Pass:
1. **Document Results**: Record test outcomes and device compatibility
2. **Performance Optimization**: Address any performance issues found
3. **Real Hardware**: Consider implementing actual Bluetooth/WiFi modules
4. **User Feedback**: Gather feedback from test users
5. **Production Deployment**: Prepare for app store submission

### If Tests Fail:
1. **Debug Issues**: Use device logs and error reporting
2. **Fix Critical Bugs**: Address crashes and major functionality issues
3. **Retest**: Run tests again after fixes
4. **Performance Tuning**: Optimize slow operations
5. **Compatibility**: Test on more device models

## 📞 Support & Troubleshooting

### Getting Help:
- Check console logs for error messages
- Use device developer tools for debugging
- Test on different device models and OS versions
- Document specific error scenarios
- Check network connectivity and permissions

### Reporting Issues:
When reporting issues, include:
- Device model and OS version
- Exact steps to reproduce
- Error messages or screenshots
- App version and build type
- Network conditions during test

Your mesh chat app is ready for comprehensive testing! 🎉