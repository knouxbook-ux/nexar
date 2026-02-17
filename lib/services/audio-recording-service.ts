/**
 * Audio Recording Service
 * Handles audio recording with noise reduction and normalization
 */

import EventEmitter from 'eventemitter3';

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

export interface AudioRecordingOptions {
  audioSource: "microphone" | "system" | "both";
  noiseReduction: boolean;
  normalization: boolean;
  sampleRate: 44100 | 48000;
}

export interface AudioRecordingStatus {
  isRecording: boolean;
  duration: number;
  level: number;
  fileSize: number;
}

class AudioRecordingService extends EventEmitter {
  private isRecording = false;
  private recordingStartTime = 0;
  private recordingDuration = 0;
  private recordingPath = "";
  private currentLevel = 0;
  private recordingOptions: AudioRecordingOptions = {
    audioSource: "microphone",
    noiseReduction: true,
    normalization: true,
    sampleRate: 48000,
  };

  constructor() {
    super();
    this.initializeService();
  }

  private async initializeService() {
    // Create audio directory if it doesn't exist
    const audioDir = `${FileSystem.documentDirectory}audio`;
    const dirInfo = await FileSystem.getInfoAsync(audioDir);
    if (!dirInfo.exists) {
      await FileSystem.makeDirectoryAsync(audioDir, { intermediates: true });
    }
  }

  /**
   * Start audio recording
   */
  async startRecording(options?: Partial<AudioRecordingOptions>): Promise<string> {
    if (this.isRecording) {
      throw new Error("Recording already in progress");
    }

    this.recordingOptions = { ...this.recordingOptions, ...options };
    this.isRecording = true;
    this.recordingStartTime = Date.now();
    this.recordingDuration = 0;

    // Generate unique filename
    const timestamp = new Date().toISOString().replace(/[:.]/g, "-");
    this.recordingPath = `${FileSystem.documentDirectory}audio/audio_${timestamp}.wav`;

    this.emit("recordingStarted", {
      path: this.recordingPath,
      options: this.recordingOptions,
    });

    // Simulate audio level monitoring
    this.simulateAudioLevels();

    return this.recordingPath;
  }

  /**
   * Stop audio recording
   */
  async stopRecording(): Promise<string> {
    if (!this.isRecording) {
      throw new Error("No recording in progress");
    }

    this.isRecording = false;
    const totalDuration = this.recordingDuration + (Date.now() - this.recordingStartTime);

    // Create mock audio file
    await FileSystem.writeAsStringAsync(
      this.recordingPath,
      JSON.stringify({
        type: "audio_recording",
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
   * Pause recording
   */
  pauseRecording(): void {
    if (!this.isRecording) {
      throw new Error("No recording in progress");
    }
    this.recordingDuration += Date.now() - this.recordingStartTime;
    this.emit("recordingPaused", { duration: this.recordingDuration });
  }

  /**
   * Resume recording
   */
  resumeRecording(): void {
    if (this.isRecording && this.recordingDuration > 0) {
      this.recordingStartTime = Date.now();
      this.emit("recordingResumed", { duration: this.recordingDuration });
    }
  }

  /**
   * Get current recording status
   */
  getStatus(): AudioRecordingStatus {
    const currentDuration = this.isRecording
      ? this.recordingDuration + (Date.now() - this.recordingStartTime)
      : this.recordingDuration;

    return {
      isRecording: this.isRecording,
      duration: currentDuration,
      level: this.currentLevel,
      fileSize: Math.floor(currentDuration * 0.024), // ~24KB per second for 48kHz
    };
  }

  /**
   * Apply noise reduction to recording
   */
  async applyNoiseReduction(filePath: string): Promise<void> {
    this.emit("processingStarted", { filePath, type: "noise_reduction" });
    // Simulate processing
    await new Promise((resolve) => setTimeout(resolve, 1000));
    this.emit("processingCompleted", { filePath, type: "noise_reduction" });
  }

  /**
   * Apply normalization to recording
   */
  async applyNormalization(filePath: string): Promise<void> {
    this.emit("processingStarted", { filePath, type: "normalization" });
    // Simulate processing
    await new Promise((resolve) => setTimeout(resolve, 800));
    this.emit("processingCompleted", { filePath, type: "normalization" });
  }

  /**
   * Mix multiple audio tracks
   */
  async mixAudioTracks(filePaths: string[]): Promise<string> {
    const timestamp = new Date().toISOString().replace(/[:.]/g, "-");
    const outputPath = `${FileSystem.documentDirectory}audio/mixed_${timestamp}.wav`;

    this.emit("mixingStarted", { inputPaths: filePaths, outputPath });

    // Simulate mixing
    await new Promise((resolve) => setTimeout(resolve, 2000));

    await FileSystem.writeAsStringAsync(
      outputPath,
      JSON.stringify({
        type: "mixed_audio",
        inputs: filePaths,
        createdAt: new Date().toISOString(),
      })
    );

    this.emit("mixingCompleted", { outputPath });
    return outputPath;
  }

  /**
   * Get all audio recordings
   */
  async getRecordings(): Promise<string[]> {
    const audioDir = `${FileSystem.documentDirectory}audio`;
    try {
      const files = await FileSystem.readDirectoryAsync(audioDir);
      return files.filter((f: string) => f.endsWith(".wav"));
    } catch {
      return [];
    }
  }

  /**
   * Delete audio recording
   */
  async deleteRecording(filename: string): Promise<void> {
    const filePath = `${FileSystem.documentDirectory}audio/${filename}`;
    await FileSystem.deleteAsync(filePath);
    this.emit("recordingDeleted", { filename });
  }

  /**
   * Simulate audio level monitoring
   */
  private simulateAudioLevels() {
    const interval = setInterval(() => {
      if (this.isRecording) {
        this.currentLevel = Math.random() * 100;
        const status = this.getStatus();
        this.emit("levelUpdate", status);
      } else {
        clearInterval(interval);
      }
    }, 100);
  }
}

export const audioRecordingService = new AudioRecordingService();


