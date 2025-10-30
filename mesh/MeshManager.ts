import { MeshMessage, MeshPeer, MeshStatus, MessageCallback, PeerCallback, StatusCallback } from './types';
import { BluetoothHandler } from './BluetoothHandler';
import { WiFiHandler } from './WiFiHandler';
import { MessageRouter } from './MessageRouter';

/**
 * MeshManager - Main controller for the mesh communication system
 */
export class MeshManager {
  private bluetoothHandler: BluetoothHandler;
  private wifiHandler: WiFiHandler;
  private messageRouter: MessageRouter;
  private deviceId: string;
  
  private isInitialized = false;
  private discoveryActive = false;
  
  // Callbacks
  private messageCallback?: MessageCallback;
  private peerCallback?: PeerCallback;
  private statusCallback?: StatusCallback;

  // Auto-discovery settings
  private discoveryInterval?: any;
  private readonly discoveryIntervalMs = 30000; // 30 seconds

  constructor(deviceId: string) {
    this.deviceId = deviceId;
    this.bluetoothHandler = new BluetoothHandler();
    this.wifiHandler = new WiFiHandler();
    this.messageRouter = new MessageRouter(deviceId);
  }

  /**
   * Initialize the mesh network system
   */
  async initMesh(): Promise<MeshStatus> {
    console.log('Initializing mesh network...');

    try {
      // Initialize communication handlers
      const bluetoothReady = await this.bluetoothHandler.initialize();
      const wifiReady = await this.wifiHandler.initialize();

      // Initialize message router
      this.messageRouter.initialize(this.bluetoothHandler, this.wifiHandler);

      // Set up callbacks
      this.setupCallbacks();

      this.isInitialized = true;

      const status: MeshStatus = {
        bluetooth: bluetoothReady,
        wifi: wifiReady,
        isConnected: false,
        activePeers: 0,
      };

      console.log('Mesh network initialized:', status);
      this.notifyStatusUpdate(status);

      return status;
    } catch (error) {
      console.error('Failed to initialize mesh network:', error);
      throw error;
    }
  }

  /**
   * Start discovering nearby devices
   */
  async startDiscovery(): Promise<MeshPeer[]> {
    if (!this.isInitialized) {
      throw new Error('Mesh network not initialized');
    }

    if (this.discoveryActive) {
      return this.messageRouter.getAllPeers();
    }

    console.log('Starting device discovery...');
    this.discoveryActive = true;

    try {
      // Start discovery on both channels
      const bluetoothPromise = this.bluetoothHandler.startDiscovery().catch(error => {
        console.warn('Bluetooth discovery failed:', error);
      });

      const wifiPromise = this.wifiHandler.startDiscovery().catch(error => {
        console.warn('Wi-Fi discovery failed:', error);
      });

      await Promise.allSettled([bluetoothPromise, wifiPromise]);

      // Set up periodic discovery
      this.startPeriodicDiscovery();

      const peers = this.messageRouter.getAllPeers();
      console.log('Discovery started, found', peers.length, 'peers');
      
      return peers;
    } catch (error) {
      console.error('Failed to start discovery:', error);
      this.discoveryActive = false;
      throw error;
    }
  }

  /**
   * Stop device discovery
   */
  async stopDiscovery(): Promise<void> {
    if (!this.discoveryActive) {
      return;
    }

    console.log('Stopping device discovery...');
    this.discoveryActive = false;

    // Stop periodic discovery
    if (this.discoveryInterval) {
      clearInterval(this.discoveryInterval);
      this.discoveryInterval = undefined;
    }

    // Stop discovery on both channels
    await Promise.allSettled([
      this.bluetoothHandler.stopDiscovery(),
      this.wifiHandler.stopDiscovery(),
    ]);

    console.log('Discovery stopped');
  }

  /**
   * Connect to all discovered peers
   */
  async connectToMesh(): Promise<boolean> {
    if (!this.isInitialized) {
      throw new Error('Mesh network not initialized');
    }

    console.log('Connecting to mesh network...');

    const peers = this.messageRouter.getAllPeers();
    const discoveredPeers = peers.filter(peer => peer.status === 'discovered');

    if (discoveredPeers.length === 0) {
      console.log('No peers available to connect');
      return false;
    }

    // Connect to all discovered peers
    const connectionPromises = discoveredPeers.map(async (peer) => {
      try {
        if (peer.type === 'bluetooth') {
          return await this.bluetoothHandler.connectToPeer(peer.id);
        } else {
          return await this.wifiHandler.connectToPeer(peer.id);
        }
      } catch (error) {
        console.error(`Failed to connect to peer ${peer.id}:`, error);
        return false;
      }
    });

    const results = await Promise.allSettled(connectionPromises);
    const successCount = results.filter(result => 
      result.status === 'fulfilled' && result.value === true
    ).length;

    const success = successCount > 0;
    console.log(`Connected to ${successCount}/${discoveredPeers.length} peers`);

    // Update status
    this.updateAndNotifyStatus();

    return success;
  }

  /**
   * Send message through the mesh network
   */
  async sendMessage(mode: 'BROADCAST' | 'SECURE', payload: string, targetPeerId?: string): Promise<boolean> {
    if (!this.isInitialized) {
      throw new Error('Mesh network not initialized');
    }

    console.log('Sending message:', { mode, targetPeerId, payloadLength: payload.length });

    try {
      const success = await this.messageRouter.sendMessage(mode, payload, targetPeerId);
      
      if (!success) {
        console.warn('Message send failed - no active connections');
      }

      return success;
    } catch (error) {
      console.error('Failed to send message:', error);
      return false;
    }
  }

  /**
   * Register callback for incoming messages
   */
  onMessageReceived(callback: MessageCallback): void {
    this.messageCallback = callback;
    this.messageRouter.setMessageCallback(callback);
  }

  /**
   * Register callback for peer updates
   */
  onPeerUpdate(callback: PeerCallback): void {
    this.peerCallback = callback;
  }

  /**
   * Register callback for status updates
   */
  onStatusUpdate(callback: StatusCallback): void {
    this.statusCallback = callback;
  }

  /**
   * Get current mesh status
   */
  getStatus(): MeshStatus {
    const connectedPeers = this.messageRouter.getConnectedPeers();
    
    return {
      bluetooth: this.bluetoothHandler ? true : false,
      wifi: this.wifiHandler ? true : false,
      isConnected: connectedPeers.length > 0,
      activePeers: connectedPeers.length,
    };
  }

  /**
   * Get all discovered peers
   */
  getPeers(): MeshPeer[] {
    return this.messageRouter.getAllPeers();
  }

  /**
   * Get connected peers only
   */
  getConnectedPeers(): MeshPeer[] {
    return this.messageRouter.getConnectedPeers();
  }

  /**
   * Get mesh statistics
   */
  getStats() {
    return {
      ...this.messageRouter.getStats(),
      isInitialized: this.isInitialized,
      discoveryActive: this.discoveryActive,
      deviceId: this.deviceId,
    };
  }

  /**
   * Disconnect from a specific peer
   */
  async disconnectPeer(peerId: string): Promise<void> {
    const peer = this.messageRouter.getAllPeers().find(p => p.id === peerId);
    
    if (!peer) {
      console.warn('Peer not found:', peerId);
      return;
    }

    try {
      if (peer.type === 'bluetooth') {
        await this.bluetoothHandler.disconnectPeer(peerId);
      } else {
        await this.wifiHandler.disconnectPeer(peerId);
      }

      console.log('Disconnected from peer:', peerId);
      this.updateAndNotifyStatus();
    } catch (error) {
      console.error('Failed to disconnect from peer:', error);
    }
  }

  /**
   * Setup internal callbacks
   */
  private setupCallbacks(): void {
    // Set up peer update callbacks
    this.bluetoothHandler.setPeerCallback((peers) => {
      this.handlePeerUpdate();
    });

    this.wifiHandler.setPeerCallback((peers) => {
      this.handlePeerUpdate();
    });
  }

  /**
   * Handle peer list updates
   */
  private handlePeerUpdate(): void {
    const allPeers = this.messageRouter.getAllPeers();
    
    if (this.peerCallback) {
      this.peerCallback(allPeers);
    }

    // Update status when peer list changes
    this.updateAndNotifyStatus();
  }

  /**
   * Update and notify status changes
   */
  private updateAndNotifyStatus(): void {
    const status = this.getStatus();
    this.notifyStatusUpdate(status);
  }

  /**
   * Notify status update
   */
  private notifyStatusUpdate(status: MeshStatus): void {
    if (this.statusCallback) {
      this.statusCallback(status);
    }
  }

  /**
   * Start periodic discovery to find new peers
   */
  private startPeriodicDiscovery(): void {
    if (this.discoveryInterval) {
      return;
    }

    this.discoveryInterval = setInterval(async () => {
      if (this.discoveryActive) {
        console.log('Periodic discovery scan...');
        
        try {
          await Promise.allSettled([
            this.bluetoothHandler.startDiscovery(),
            this.wifiHandler.startDiscovery(),
          ]);
        } catch (error) {
          console.warn('Periodic discovery failed:', error);
        }
      }
    }, this.discoveryIntervalMs);
  }

  /**
   * Cleanup and shutdown mesh network
   */
  async cleanup(): Promise<void> {
    console.log('Cleaning up mesh network...');

    await this.stopDiscovery();

    // Cleanup handlers
    await Promise.allSettled([
      this.bluetoothHandler.cleanup(),
      this.wifiHandler.cleanup(),
    ]);

    // Cleanup router
    this.messageRouter.cleanup();

    this.isInitialized = false;
    console.log('Mesh network cleanup complete');
  }
}