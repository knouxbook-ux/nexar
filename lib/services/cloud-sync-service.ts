/**
 * Cloud Sync Service
 * Handles automatic cloud backup with encryption and compression
 */

import { EventEmitter } from "events";

// Check if we're in a web environment
const isWeb = typeof window !== 'undefined' && !('documentDirectory' in (global as any));

// Import FileSystem only if not on web
let FileSystem: any = null;
if (!isWeb) {
  try {
    FileSystem = require('expo-file-system/legacy');
  } catch (e) {
    console.warn('FileSystem not available in this environment');
  }
}

// Import AsyncStorage with fallback
let AsyncStorage: any = null;
try {
  AsyncStorage = require('@react-native-async-storage/async-storage').default;
} catch (e) {
  // Use localStorage as fallback for web
  AsyncStorage = {
    getItem: (key: string) => Promise.resolve(localStorage.getItem(key)),
    setItem: (key: string, value: string) => Promise.resolve(localStorage.setItem(key, value)),
    removeItem: (key: string) => Promise.resolve(localStorage.removeItem(key)),
  };
}

export interface SyncOptions {
  autoSync: boolean;
  syncInterval: number; // in minutes
  encryption: boolean;
  compression: boolean;
}

export interface SyncStatus {
  isSyncing: boolean;
  lastSyncTime: number | null;
  syncedFiles: number;
  totalFiles: number;
  storageUsed: number;
  encryptionEnabled: boolean;
}

class CloudSyncService extends EventEmitter {
  private isSyncing = false;
  private lastSyncTime: number | null = null;
  private syncedFiles = 0;
  private totalFiles = 0;
  private storageUsed = 0;
  private syncOptions: SyncOptions = {
    autoSync: true,
    syncInterval: 30,
    encryption: true,
    compression: true,
  };
  private syncInterval: ReturnType<typeof setInterval> | null = null;

  constructor() {
    super();
    this.initializeService();
  }

  private async initializeService() {
    // Load saved sync options
    const savedOptions = await AsyncStorage.getItem("syncOptions");
    if (savedOptions) {
      this.syncOptions = JSON.parse(savedOptions);
    }

    // Start auto-sync if enabled
    if (this.syncOptions.autoSync) {
      this.startAutoSync();
    }
  }

  /**
   * Start manual sync
   */
  async startSync(): Promise<void> {
    if (this.isSyncing) {
      throw new Error("Sync already in progress");
    }

    this.isSyncing = true;
    this.syncedFiles = 0;

    this.emit("syncStarted", { timestamp: Date.now() });

    try {
      // Get all files to sync
      const files = await this.getFilesToSync();
      this.totalFiles = files.length;

      // Simulate syncing files
      for (const file of files) {
        await this.syncFile(file);
        this.syncedFiles++;
        this.emit("fileSynced", {
          file,
          progress: (this.syncedFiles / this.totalFiles) * 100,
        });
      }

      this.lastSyncTime = Date.now();
      await AsyncStorage.setItem("lastSyncTime", this.lastSyncTime.toString());

      this.isSyncing = false;
      this.emit("syncCompleted", {
        filesSynced: this.syncedFiles,
        timestamp: this.lastSyncTime,
      });
    } catch (error) {
      this.isSyncing = false;
      this.emit("syncFailed", { error: error instanceof Error ? error.message : "Unknown error" });
      throw error;
    }
  }

  /**
   * Get current sync status
   */
  getStatus(): SyncStatus {
    return {
      isSyncing: this.isSyncing,
      lastSyncTime: this.lastSyncTime,
      syncedFiles: this.syncedFiles,
      totalFiles: this.totalFiles,
      storageUsed: this.storageUsed,
      encryptionEnabled: this.syncOptions.encryption,
    };
  }

  /**
   * Update sync options
   */
  async updateSyncOptions(options: Partial<SyncOptions>): Promise<void> {
    this.syncOptions = { ...this.syncOptions, ...options };
    await AsyncStorage.setItem("syncOptions", JSON.stringify(this.syncOptions));

    // Restart auto-sync if interval changed
    if (options.syncInterval !== undefined || options.autoSync !== undefined) {
      this.stopAutoSync();
      if (this.syncOptions.autoSync) {
        this.startAutoSync();
      }
    }

    this.emit("optionsUpdated", this.syncOptions);
  }

  /**
   * Get sync options
   */
  getSyncOptions(): SyncOptions {
    return { ...this.syncOptions };
  }

  /**
   * Start automatic sync
   */
  private startAutoSync(): void {
    if (this.syncInterval) {
      clearInterval(this.syncInterval);
    }

    this.syncInterval = setInterval(() => {
      this.startSync().catch((error) => {
        console.error("Auto-sync failed:", error);
      });
    }, this.syncOptions.syncInterval * 60 * 1000);

    this.emit("autoSyncStarted", { interval: this.syncOptions.syncInterval });
  }

  /**
   * Stop automatic sync
   */
  private stopAutoSync(): void {
    if (this.syncInterval) {
      clearInterval(this.syncInterval);
      this.syncInterval = null;
    }
    this.emit("autoSyncStopped");
  }

  /**
   * Get files to sync
   */
  private async getFilesToSync(): Promise<string[]> {
    const files: string[] = [];
    const dirs = ["recordings", "audio", "edited_videos"];

    for (const dir of dirs) {
      const dirPath = `${FileSystem.documentDirectory}${dir}`;
      try {
        const dirFiles = await FileSystem.readDirectoryAsync(dirPath);
        files.push(...dirFiles.map((f: string) => `${dirPath}/${f}`));
      } catch {
        // Directory doesn't exist yet
      }
    }

    return files;
  }

  /**
   * Sync individual file
   */
  private async syncFile(filePath: string): Promise<void> {
    // Simulate file sync with encryption and compression
    const fileInfo = await FileSystem.getInfoAsync(filePath);
    if (fileInfo.exists && fileInfo.size) {
      this.storageUsed += fileInfo.size;

      // Simulate encryption if enabled
      if (this.syncOptions.encryption) {
        await this.encryptFile(filePath);
      }

      // Simulate compression if enabled
      if (this.syncOptions.compression) {
        await this.compressFile(filePath);
      }

      // Simulate upload
      await new Promise((resolve) => setTimeout(resolve, 500));
    }
  }

  /**
   * Encrypt file (simulated)
   */
  private async encryptFile(filePath: string): Promise<void> {
    // In a real implementation, this would use actual encryption
    await new Promise((resolve) => setTimeout(resolve, 100));
  }

  /**
   * Compress file (simulated)
   */
  private async compressFile(filePath: string): Promise<void> {
    // In a real implementation, this would use actual compression
    await new Promise((resolve) => setTimeout(resolve, 100));
  }

  /**
   * Get sync history
   */
  async getSyncHistory(): Promise<any[]> {
    const history = await AsyncStorage.getItem("syncHistory");
    return history ? JSON.parse(history) : [];
  }

  /**
   * Clear sync history
   */
  async clearSyncHistory(): Promise<void> {
    await AsyncStorage.removeItem("syncHistory");
    this.emit("historyCleared");
  }
}

export const cloudSyncService = new CloudSyncService();
