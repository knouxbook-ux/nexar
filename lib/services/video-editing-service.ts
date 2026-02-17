/**
 * Video Editing Service
 * Provides comprehensive video editing capabilities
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

export interface VideoEditingOptions {
  trimStart?: number;
  trimEnd?: number;
  speed?: number;
  brightness?: number;
  contrast?: number;
  saturation?: number;
  transition?: "fade" | "slide" | "dissolve" | "none";
}

export interface VideoExportOptions {
  quality: "low" | "medium" | "high" | "4k";
  format: "mp4" | "mov" | "webm";
}

class VideoEditingService extends EventEmitter {
  private isProcessing = false;
  private processingProgress = 0;

  constructor() {
    super();
    this.initializeService();
  }

  private async initializeService() {
    // Create editing directory if it doesn't exist
    const editingDir = `${FileSystem.documentDirectory}edited_videos`;
    const dirInfo = await FileSystem.getInfoAsync(editingDir);
    if (!dirInfo.exists) {
      await FileSystem.makeDirectoryAsync(editingDir, { intermediates: true });
    }
  }

  /**
   * Trim video to specified start and end times (in seconds)
   */
  async trimVideo(
    inputPath: string,
    startTime: number,
    endTime: number
  ): Promise<string> {
    if (this.isProcessing) {
      throw new Error("Processing already in progress");
    }

    this.isProcessing = true;
    this.processingProgress = 0;

    const timestamp = new Date().toISOString().replace(/[:.]/g, "-");
    const outputPath = `${FileSystem.documentDirectory}edited_videos/trimmed_${timestamp}.mp4`;

    this.emit("processingStarted", {
      operation: "trim",
      inputPath,
      startTime,
      endTime,
    });

    // Simulate trimming process
    await this.simulateProcessing(2000);

    await FileSystem.writeAsStringAsync(
      outputPath,
      JSON.stringify({
        type: "trimmed_video",
        original: inputPath,
        startTime,
        endTime,
        createdAt: new Date().toISOString(),
      })
    );

    this.isProcessing = false;
    this.emit("processingCompleted", { operation: "trim", outputPath });

    return outputPath;
  }

  /**
   * Merge multiple videos into one
   */
  async mergeVideos(inputPaths: string[]): Promise<string> {
    if (this.isProcessing) {
      throw new Error("Processing already in progress");
    }

    this.isProcessing = true;
    this.processingProgress = 0;

    const timestamp = new Date().toISOString().replace(/[:.]/g, "-");
    const outputPath = `${FileSystem.documentDirectory}edited_videos/merged_${timestamp}.mp4`;

    this.emit("processingStarted", {
      operation: "merge",
      inputPaths,
      count: inputPaths.length,
    });

    // Simulate merging process
    await this.simulateProcessing(3000);

    await FileSystem.writeAsStringAsync(
      outputPath,
      JSON.stringify({
        type: "merged_video",
        inputs: inputPaths,
        createdAt: new Date().toISOString(),
      })
    );

    this.isProcessing = false;
    this.emit("processingCompleted", { operation: "merge", outputPath });

    return outputPath;
  }

  /**
   * Apply color correction to video
   */
  async applyColorCorrection(
    inputPath: string,
    options: VideoEditingOptions
  ): Promise<string> {
    if (this.isProcessing) {
      throw new Error("Processing already in progress");
    }

    this.isProcessing = true;
    this.processingProgress = 0;

    const timestamp = new Date().toISOString().replace(/[:.]/g, "-");
    const outputPath = `${FileSystem.documentDirectory}edited_videos/color_corrected_${timestamp}.mp4`;

    this.emit("processingStarted", {
      operation: "color_correction",
      inputPath,
      options,
    });

    // Simulate color correction
    await this.simulateProcessing(2500);

    await FileSystem.writeAsStringAsync(
      outputPath,
      JSON.stringify({
        type: "color_corrected_video",
        original: inputPath,
        brightness: options.brightness || 0,
        contrast: options.contrast || 0,
        saturation: options.saturation || 0,
        createdAt: new Date().toISOString(),
      })
    );

    this.isProcessing = false;
    this.emit("processingCompleted", { operation: "color_correction", outputPath });

    return outputPath;
  }

  /**
   * Add transition between videos
   */
  async addTransition(
    inputPaths: string[],
    transitionType: "fade" | "slide" | "dissolve"
  ): Promise<string> {
    if (this.isProcessing) {
      throw new Error("Processing already in progress");
    }

    this.isProcessing = true;
    this.processingProgress = 0;

    const timestamp = new Date().toISOString().replace(/[:.]/g, "-");
    const outputPath = `${FileSystem.documentDirectory}edited_videos/transitioned_${timestamp}.mp4`;

    this.emit("processingStarted", {
      operation: "transition",
      inputPaths,
      transitionType,
    });

    // Simulate transition application
    await this.simulateProcessing(2000);

    await FileSystem.writeAsStringAsync(
      outputPath,
      JSON.stringify({
        type: "transitioned_video",
        inputs: inputPaths,
        transition: transitionType,
        createdAt: new Date().toISOString(),
      })
    );

    this.isProcessing = false;
    this.emit("processingCompleted", { operation: "transition", outputPath });

    return outputPath;
  }

  /**
   * Change video speed (slow motion or fast forward)
   */
  async changeSpeed(inputPath: string, speed: number): Promise<string> {
    if (this.isProcessing) {
      throw new Error("Processing already in progress");
    }

    this.isProcessing = true;
    this.processingProgress = 0;

    const timestamp = new Date().toISOString().replace(/[:.]/g, "-");
    const outputPath = `${FileSystem.documentDirectory}edited_videos/speed_adjusted_${timestamp}.mp4`;

    this.emit("processingStarted", {
      operation: "speed_adjustment",
      inputPath,
      speed,
    });

    // Simulate speed adjustment
    await this.simulateProcessing(1500);

    await FileSystem.writeAsStringAsync(
      outputPath,
      JSON.stringify({
        type: "speed_adjusted_video",
        original: inputPath,
        speed,
        createdAt: new Date().toISOString(),
      })
    );

    this.isProcessing = false;
    this.emit("processingCompleted", { operation: "speed_adjustment", outputPath });

    return outputPath;
  }

  /**
   * Export video with specified quality and format
   */
  async exportVideo(
    inputPath: string,
    options: VideoExportOptions
  ): Promise<string> {
    if (this.isProcessing) {
      throw new Error("Processing already in progress");
    }

    this.isProcessing = true;
    this.processingProgress = 0;

    const timestamp = new Date().toISOString().replace(/[:.]/g, "-");
    const outputPath = `${FileSystem.documentDirectory}edited_videos/exported_${timestamp}.${options.format}`;

    this.emit("processingStarted", {
      operation: "export",
      inputPath,
      quality: options.quality,
      format: options.format,
    });

    // Simulate export process
    const duration = options.quality === "4k" ? 4000 : options.quality === "high" ? 3000 : 2000;
    await this.simulateProcessing(duration);

    await FileSystem.writeAsStringAsync(
      outputPath,
      JSON.stringify({
        type: "exported_video",
        original: inputPath,
        quality: options.quality,
        format: options.format,
        createdAt: new Date().toISOString(),
      })
    );

    this.isProcessing = false;
    this.emit("processingCompleted", { operation: "export", outputPath });

    return outputPath;
  }

  /**
   * Get processing progress
   */
  getProgress(): number {
    return this.processingProgress;
  }

  /**
   * Cancel current processing
   */
  cancelProcessing(): void {
    this.isProcessing = false;
    this.processingProgress = 0;
    this.emit("processingCancelled");
  }

  /**
   * Get list of edited videos
   */
  async getEditedVideos(): Promise<string[]> {
    const editingDir = `${FileSystem.documentDirectory}edited_videos`;
    try {
      const files = await FileSystem.readDirectoryAsync(editingDir);
      return files.filter((f: string) => f.endsWith(".mp4"));
    } catch {
      return [];
    }
  }

  /**
   * Delete edited video
   */
  async deleteVideo(filename: string): Promise<void> {
    const filePath = `${FileSystem.documentDirectory}edited_videos/${filename}`;
    await FileSystem.deleteAsync(filePath);
    this.emit("videoDeleted", { filename });
  }

  /**
   * Simulate processing with progress updates
   */
  private async simulateProcessing(duration: number): Promise<void> {
    return new Promise((resolve) => {
      const startTime = Date.now();
      const interval = setInterval(() => {
        const elapsed = Date.now() - startTime;
        this.processingProgress = Math.min((elapsed / duration) * 100, 100);
        this.emit("progressUpdate", { progress: this.processingProgress });

        if (elapsed >= duration) {
          clearInterval(interval);
          this.processingProgress = 100;
          resolve();
        }
      }, 100);
    });
  }
}

export const videoEditingService = new VideoEditingService();
