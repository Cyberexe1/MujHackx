# Backend Security & Storage System - Stage 3

## Overview
The backend system provides end-to-end encryption, secure key management, persistent storage, and reliable message delivery for the mesh network.

## Architecture

```
BackendManager (Main Controller)
├── KeyManager (RSA Key Management)
├── Database (Message & Peer Storage)
├── MessageEncryptor (E2E Encryption)
└── DeliveryManager (Reliable Delivery)
```

## Key Features

### ✅ **Security Layer**
- **RSA Encryption**: 2048-bit RSA key pairs for each device
- **End-to-End Encryption**: Messages encrypted before mesh transmission
- **Key Exchange**: Secure peer key distribution and verification
- **Trust Management**: Manual peer verification system

### ✅ **Storage Layer**
- **Message Persistence**: All messages stored locally with metadata
- **Peer Database**: Known peers with public keys and trust status
- **Delivery Tracking**: Message delivery status and retry logic
- **Data Cleanup**: Automatic cleanup of old messages

### ✅ **Reliability Layer**
- **Delivery Confirmation**: ACK system for secure messages
- **Retry Logic**: Automatic retry for failed deliveries
- **Message Queuing**: Offline message queuing and sync
- **Status Tracking**: Comprehensive delivery status monitoring

## Components

### 1. KeyManager
Manages cryptographic keys and peer relationships.

**Features:**
- RSA key pair generation and storage
- Peer public key management
- Trust verification system
- Key exchange protocol

**Usage:**
```typescript
const keyManager = KeyManager.getInstance();
await keyManager.initialize();

// Get device keys
const publicKey = keyManager.getPublicKey();
const privateKey = keyManager.getPrivateKey();

// Manage peer keys
await keyManager.addPeerKey(peerId, peerName, publicKey);
const peerKey = keyManager.getPeerKey(peerId);
await keyManager.trustPeer(peerId);
```

### 2. Database
Local storage for messages, peers, and metadata.

**Features:**
- SQLite-based storage (mock implementation for Expo)
- Message CRUD operations
- Peer information storage
- Query and filtering capabilities

**Usage:**
```typescript
const database = Database.getInstance();
await database.initialize();

// Store messages
await database.saveMessage(storedMessage);
const messages = await database.getAllMessages();

// Manage peers
await database.savePeer(peerInfo);
const peers = await database.getAllPeers();
```

### 3. MessageEncryptor
Handles message encryption and decryption.

**Features:**
- RSA encryption for message content
- Secure random IV generation
- Error handling and validation
- Performance optimization

**Usage:**
```typescript
const encryptor = new MessageEncryptor();

// Encrypt message
const encrypted = await encryptor.encryptMessage(text, publicKey);

// Decrypt message
const decrypted = await encryptor.decryptMessage(encrypted, privateKey);
```

### 4. DeliveryManager
Ensures reliable message delivery.

**Features:**
- Delivery status tracking
- Automatic retry logic
- Configurable retry intervals
- Delivery callbacks

**Usage:**
```typescript
const deliveryManager = DeliveryManager.getInstance();

// Track message delivery
deliveryManager.trackMessage(messageId, retryCallback);

// Check delivery status
const status = deliveryManager.getDeliveryStatus(messageId);

// Manual retry
await deliveryManager.retryMessage(messageId);
```

### 5. BackendManager
Main controller that orchestrates all backend components.

**Features:**
- Unified API for all backend operations
- Component initialization and coordination
- Message processing pipeline
- Statistics and monitoring

## Message Flow

### Outgoing Messages
1. **Input**: Plain text message from UI
2. **Processing**: BackendManager.processOutgoingMessage()
3. **Encryption**: MessageEncryptor encrypts content
4. **Storage**: Database stores encrypted message
5. **Tracking**: DeliveryManager tracks for reliable delivery
6. **Output**: Encrypted MeshMessage for transmission

### Incoming Messages
1. **Input**: Encrypted MeshMessage from mesh network
2. **Processing**: BackendManager.processIncomingMessage()
3. **Decryption**: MessageEncryptor decrypts content
4. **Storage**: Database stores decrypted message
5. **Callback**: UI notified of new message
6. **Output**: StoredMessage for display

## Security Model

### Key Management
- Each device generates a unique RSA key pair
- Public keys shared during peer discovery
- Private keys never leave the device
- Manual trust verification required

### Encryption Process
1. Generate random AES key for message
2. Encrypt message with AES key
3. Encrypt AES key with recipient's RSA public key
4. Combine encrypted message + encrypted key
5. Transmit via mesh network

### Trust Model
- **Discovered**: Peer found but not verified
- **Trusted**: Manually verified by user
- **Secure Messages**: Only sent to trusted peers
- **Broadcast Messages**: Sent to all peers

## API Reference

### BackendManager Methods
```typescript
// Initialization
await backendManager.initialize(deviceId, deviceName)

// Message Processing
await backendManager.processOutgoingMessage(text, mode, fromId, toId?)
await backendManager.processIncomingMessage(meshMessage)

// Data Access
await backendManager.getAllMessages()
await backendManager.getMessagesBetween(device1, device2)
await backendManager.getAllPeers()

// Management
await backendManager.trustPeer(peerId)
await backendManager.markMessageAsRead(messageId)
await backendManager.cleanup(olderThanDays?)
await backendManager.reset()
```

### Message Types
```typescript
interface StoredMessage {
  id: string;
  from: string;
  to: string;
  text: string;
  timestamp: number;
  mode: 'BROADCAST' | 'SECURE';
  type: 'sent' | 'received';
  delivered: boolean;
  read: boolean;
}

interface EncryptedMessage {
  id: string;
  from: string;
  to: string;
  encryptedContent: string;
  timestamp: number;
  mode: 'BROADCAST' | 'SECURE';
}
```

## Expo Compatibility

The current implementation uses mock modules for Expo compatibility:
- **Database**: AsyncStorage instead of SQLite
- **KeyManager**: AsyncStorage for key persistence
- **Encryption**: crypto-js for RSA operations

## Production Deployment

For production with bare React Native:
1. Replace Database mock with actual SQLite implementation
2. Use react-native-keychain for secure key storage
3. Implement proper RSA key generation with native crypto
4. Add biometric authentication for key access
5. Configure proper security policies

## Testing

The backend includes comprehensive testing capabilities:
- **Encryption Test**: Verify encrypt/decrypt cycle
- **Storage Test**: Test message and peer persistence
- **Key Management**: Test key generation and exchange
- **Delivery Tracking**: Test retry and ACK systems

## Performance Considerations

- **Lazy Loading**: Components initialized on demand
- **Caching**: Frequently accessed data cached in memory
- **Cleanup**: Automatic cleanup of old messages and keys
- **Batching**: Batch database operations for efficiency

## Security Best Practices

1. **Key Rotation**: Regularly generate new key pairs
2. **Trust Verification**: Always verify peer identity manually
3. **Data Cleanup**: Regularly clean old messages and keys
4. **Secure Storage**: Use device keychain for private keys
5. **Network Security**: Always encrypt before mesh transmission

## Integration with Mesh Layer

The backend integrates seamlessly with the mesh communication layer:
- **Outgoing**: Mesh calls backend.processOutgoingMessage()
- **Incoming**: Mesh calls backend.processIncomingMessage()
- **Callbacks**: Backend notifies UI of new messages
- **Status**: Backend tracks delivery via mesh ACKs

## Next Steps (Stage 4)
- Advanced threat detection
- Message signing and verification
- Group chat encryption
- Blockchain-based trust network
- Advanced key management (key rotation, recovery)