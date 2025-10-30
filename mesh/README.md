# Mesh Communication System - Stage 2

## Overview
This is the core mesh communication engine that handles offline peer-to-peer messaging using Bluetooth Low Energy and Wi-Fi Direct.

## Architecture

```
MeshManager (Main Controller)
├── BluetoothHandler (BLE Communication)
├── WiFiHandler (Wi-Fi Direct Communication)
├── MessageRouter (Message Routing & Mesh Logic)
└── CacheManager (Duplicate Prevention)
```

## Key Features

### ✅ Implemented
- **MeshManager**: Main API controller with clean interface
- **BluetoothHandler**: BLE discovery, connection, and messaging (with mock implementation)
- **WiFiHandler**: Wi-Fi Direct P2P communication (mock implementation for testing)
- **MessageRouter**: Intelligent message routing with mesh propagation
- **CacheManager**: Prevents duplicate message loops in mesh network
- **Auto-discovery**: Periodic scanning for new peers
- **Message Types**: Broadcast and secure messaging modes
- **ACK System**: Acknowledgment system for reliable delivery
- **Fallback Logic**: Automatic fallback between Bluetooth and Wi-Fi

### 🔄 Integration Points
- **Frontend Integration**: Connected to React Context for UI updates
- **Message Callbacks**: Real-time message delivery to chat interface
- **Peer Management**: Dynamic peer list updates
- **Status Monitoring**: Connection status and mesh health

## Usage

### Basic Setup
```typescript
import { MeshManager } from '@/mesh';

const meshManager = new MeshManager(deviceId);

// Initialize
await meshManager.initMesh();

// Start discovery
await meshManager.startDiscovery();

// Connect to peers
await meshManager.connectToMesh();

// Send message
await meshManager.sendMessage('BROADCAST', 'Hello mesh!');
```

### Event Handling
```typescript
// Listen for incoming messages
meshManager.onMessageReceived((message) => {
  console.log('Received:', message.payload);
});

// Monitor peer updates
meshManager.onPeerUpdate((peers) => {
  console.log('Peers:', peers.length);
});

// Track connection status
meshManager.onStatusUpdate((status) => {
  console.log('Status:', status);
});
```

## Message Flow

1. **Send Message** → MessageRouter formats and assigns UUID
2. **Channel Selection** → Try Bluetooth first, fallback to Wi-Fi
3. **Mesh Propagation** → Peers re-broadcast to extend range
4. **Duplicate Prevention** → CacheManager prevents loops
5. **ACK System** → Secure messages wait for acknowledgment

## Testing

The system includes mock implementations for testing:
- Simulated peer discovery after 2 seconds
- Mock message reception after 3 seconds
- Automatic connection simulation
- Test message generation

## Expo Compatibility

The current implementation uses mock modules for Expo managed workflow compatibility:
- **BluetoothHandler**: Uses mock BLE manager instead of `react-native-ble-manager`
- **WiFiHandler**: Uses mock Wi-Fi P2P instead of `react-native-wifi-p2p`
- **Simulation**: Automatically generates test peers and messages for development

## Production Notes

For production deployment with bare React Native:
- Install `react-native-ble-manager` and replace mock implementation
- Install `react-native-wifi-p2p` and replace mock implementation
- Add proper BLE service/characteristic setup
- Implement TCP server for Wi-Fi Direct data transfer
- Add encryption layer (Stage 3)
- Configure proper permissions for Bluetooth and Wi-Fi
- Link native modules properly

## API Reference

### MeshManager Methods
- `initMesh()` - Initialize the mesh system
- `startDiscovery()` - Begin peer discovery
- `connectToMesh()` - Connect to discovered peers
- `sendMessage(mode, payload, targetId?)` - Send message
- `getStatus()` - Get current mesh status
- `getPeers()` - Get all discovered peers
- `cleanup()` - Shutdown and cleanup

### Message Types
- **BROADCAST**: Public message to all peers
- **SECURE**: Encrypted message (Stage 3 will add encryption)

### Peer Status
- **discovered**: Found but not connected
- **connecting**: Connection in progress
- **connected**: Active connection established
- **disconnected**: Previously connected, now offline

## Next Steps (Stage 3)
- Add end-to-end encryption
- Implement secure key exchange
- Add message persistence
- Enhanced reliability features