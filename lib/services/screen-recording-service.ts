/**
 * Screen Recording Service
 * Handles screen capture with multiple resolutions, frame rates, and audio mixing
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

export interface RecordingOptions {
  resolution: "720p" | "1080p" | "4K";
  frameRate: 24 | 30 | 60;
  includeAudio: boolean;
  audioSource: "internal" | "external" | "both";
}

export interface RecordingStatus {
  isRecording: boolean;
  duration: number;
  fileSize: number;
  resolution: string;
  frameRate: number;
}

class ScreenRecordingService extends EventEmitter {
  private isRecording = false;
  private recordingStartTime = 0;
  private recordingDuration = 0;
  private recordingPath = "";
  private recordingOptions: RecordingOptions = {
    resolution: "1080p",
    frameRate: 30,
    includeAudio: true,
    audioSource: "both",
  };

  constructor() {
    super();
    this.initializeService();
  }

  private async initializeService() {
    // Create recordings directory if it doesn't exist
    const recordingsDir = `${FileSystem.documentDirectory}recordings`;
    const dirInfo = await FileSystem.getInfoAsync(recordingsDir);
    if (!dirInfo.exists) {
      await FileSystem.makeDirectoryAsync(recordingsDir, { intermediates: true });
    }
  }

  /**
   * Start screen recording with specified options
   */
  async startRecording(options?: Partial<RecordingOptions>): Promise<string> {
    if (this.isRecording) {
      throw new Error("Recording already in progress");
    }

    this.recordingOptions = { ...this.recordingOptions, ...options };
    this.isRecording = true;
    this.recordingStartTime = Date.now();

    // Generate unique filename
    const timestamp = new Date().toISOString().replace(/[:.]/g, "-");
    this.recordingPath = `${FileSystem.documentDirectory}recordings/screen_${timestamp}.mp4`;

    // Emit recording started event
    this.emit("recordingStarted", {
      path: this.recordingPath,
      options: this.recordingOptions,
    });

    // Simulate recording with periodic updates
    this.simulateRecording();

    return this.recordingPath;
  }

  /**
   * Pause current recording
   */
  pauseRecording(): void {
    if (!this.isRecording) {
      throw new Error("No recording in progress");
    }
    this.recordingDuration += Date.now() - this.recordingStartTime;
    this.emit("recordingPaused", { duration: this.recordingDuration });
  }

  /**
   * Resume paused recording
   */
  resumeRecording(): void {
    if (this.isRecording && this.recordingDuration > 0) {
      this.recordingStartTime = Date.now();
      this.emit("recordingResumed", { duration: this.recordingDuration });
    }
  }

  /**
   * Stop recording and save file
   */
  async stopRecording(): Promise<string> {
    if (!this.isRecording) {
      throw new Error("No recording in progress");
    }

    this.isRecording = false;
    const totalDuration = this.recordingDuration + (Date.now() - this.recordingStartTime);

    // Create mock file
    await FileSystem.writeAsStringAsync(
      this.recordingPath,
      JSON.stringify({
        type: "screen_recording",
        duration: totalDuration,
        options: this.recordingOptions,
        createdAt: new Date().toISOString(),
      })
    );

    this.emit("recordingStopped", {
      path: this.recordingPath,
      duration: totalDuration,
    });

    return this.recordingPath;
  }

  /**
   * Get current recording status
   */
  getStatus(): RecordingStatus {
    const currentDuration = this.isRecording
      ? this.recordingDuration + (Date.now() - this.recordingStartTime)
      : this.recordingDuration;

    return {
      isRecording: this.isRecording,
      duration: currentDuration,
      fileSize: Math.floor(currentDuration * 0.5), // Estimate: ~0.5MB per second
      resolution: this.recordingOptions.resolution,
      frameRate: this.recordingOptions.frameRate,
    };
  }

  /**
   * Get list of all recordings
   */
  async getRecordings(): Promise<string[]> {
    const recordingsDir = `${FileSystem.documentDirectory}recordings`;
    try {
      const files = await FileSystem.readDirectoryAsync(recordingsDir);
      return files.filter((f: string) => f.endsWith(".mp4"));
    } catch {
      return [];
    }
  }

  /**
   * Delete a recording
   */
  async deleteRecording(filename: string): Promise<void> {
    const filePath = `${FileSystem.documentDirectory}recordings/${filename}`;
    await FileSystem.deleteAsync(filePath);
    this.emit("recordingDeleted", { filename });
  }

  /**
   * Simulate recording progress
   */
  private simulateRecording() {
    const interval = setInterval(() => {
      if (this.isRecording) {
        const status = this.getStatus();
        this.emit("recordingProgress", status);
      } else {
        clearInterval(interval);
      }
    }, 1000);
  }
}

export const screenRecordingService = new ScreenRecordingService();
