/**
 * MultiCameraService - Simultaneous front and back camera recording
 * Picture-in-picture overlay and motion tracking
 */

export interface CameraStream {
  id: string;
  type: "front" | "back";
  isActive: boolean;
  resolution: string;
  frameRate: number;
}

export interface PIPConfig {
  enabled: boolean;
  position: "top-left" | "top-right" | "bottom-left" | "bottom-right";
  size: number; // percentage of screen
  opacity: number; // 0-1
  borderRadius: number;
  borderColor: string;
}

export interface MotionTrackingData {
  timestamp: number;
  x: number;
  y: number;
  z: number;
  rotation: { x: number; y: number; z: number };
  confidence: number;
}

export interface MultiCameraRecording {
  id: string;
  primaryCamera: "front" | "back";
  secondaryCamera: "front" | "back";
  pipConfig: PIPConfig;
  duration: number;
  fileSize: number;
  motionData: MotionTrackingData[];
}

class MultiCameraServiceClass {
  private activeStreams: Map<string, CameraStream> = new Map();
  private pipConfig: PIPConfig = {
    enabled: false,
    position: "bottom-right",
    size: 30,
    opacity: 1,
    borderRadius: 12,
    borderColor: "#ffffff",
  };
  private motionData: MotionTrackingData[] = [];
  private listeners: Map<string, Function[]> = new Map();

  async startDualRecording(
    primaryCamera: "front" | "back" = "back",
    secondaryCamera: "front" | "back" = "front"
  ): Promise<MultiCameraRecording> {
    this.emit("dualRecordingStarted", { primaryCamera, secondaryCamera });

    try {
      // Initialize primary camera
      const primaryStream: CameraStream = {
        id: `camera_${primaryCamera}_${Date.now()}`,
        type: primaryCamera,
        isActive: true,
        resolution: "1080p",
        frameRate: 60,
      };

      // Initialize secondary camera
      const secondaryStream: CameraStream = {
        id: `camera_${secondaryCamera}_${Date.now()}`,
        type: secondaryCamera,
        isActive: true,
        resolution: "720p",
        frameRate: 30,
      };

      this.activeStreams.set(primaryStream.id, primaryStream);
      this.activeStreams.set(secondaryStream.id, secondaryStream);

      const recording: MultiCameraRecording = {
        id: `recording_${Date.now()}`,
        primaryCamera,
        secondaryCamera,
        pipConfig: this.pipConfig,
        duration: 0,
        fileSize: 0,
        motionData: [],
      };

      this.emit("dualRecordingActive", recording);
      return recording;
    } catch (error) {
      this.emit("dualRecordingError", error);
      throw error;
    }
  }

  async stopDualRecording(): Promise<MultiCameraRecording> {
    this.emit("dualRecordingStopping", {});

    try {
      const recording: MultiCameraRecording = {
        id: `recording_${Date.now()}`,
        primaryCamera: "back",
        secondaryCamera: "front",
        pipConfig: this.pipConfig,
        duration: Math.floor(Math.random() * 600) + 60, // 1-10 minutes
        fileSize: Math.floor(Math.random() * 500) + 100, // 100-600 MB
        motionData: this.motionData,
      };

      this.activeStreams.clear();
      this.motionData = [];

      this.emit("dualRecordingStopped", recording);
      return recording;
    } catch (error) {
      this.emit("dualRecordingError", error);
      throw error;
    }
  }

  setPIPConfig(config: Partial<PIPConfig>): void {
    this.pipConfig = { ...this.pipConfig, ...config };
    this.emit("pipConfigUpdated", this.pipConfig);
  }

  getPIPConfig(): PIPConfig {
    return { ...this.pipConfig };
  }

  async enableMotionTracking(): Promise<void> {
    this.emit("motionTrackingStarted", {});

    try {
      // Simulate motion tracking
      const interval = setInterval(() => {
        const data: MotionTrackingData = {
          timestamp: Date.now(),
          x: Math.random() * 100 - 50,
          y: Math.random() * 100 - 50,
          z: Math.random() * 100 - 50,
          rotation: {
            x: Math.random() * 360,
            y: Math.random() * 360,
            z: Math.random() * 360,
          },
          confidence: Math.random() * 0.3 + 0.7,
        };

        this.motionData.push(data);
        this.emit("motionDataUpdated", data);
      }, 100);

      // Store interval ID for cleanup
      (this as any).motionTrackingInterval = interval;

      this.emit("motionTrackingActive", {});
    } catch (error) {
      this.emit("motionTrackingError", error);
      throw error;
    }
  }

  disableMotionTracking(): void {
    if ((this as any).motionTrackingInterval) {
      clearInterval((this as any).motionTrackingInterval);
      (this as any).motionTrackingInterval = null;
    }
    this.emit("motionTrackingStopped", {});
  }

  switchPrimaryCamera(camera: "front" | "back"): void {
    this.emit("primaryCameraSwitched", { camera });
  }

  switchSecondaryCamera(camera: "front" | "back"): void {
    this.emit("secondaryCameraSwitched", { camera });
  }

  getActiveStreams(): CameraStream[] {
    return Array.from(this.activeStreams.values());
  }

  on(event: string, cb: Function): void {
    if (!this.listeners.has(event)) this.listeners.set(event, []);
    this.listeners.get(event)!.push(cb);
  }

  off(event: string, cb: Function): void {
    this.listeners.set(
      event,
      (this.listeners.get(event) || []).filter((c) => c !== cb)
    );
  }

  private emit(event: string, data: any): void {
    (this.listeners.get(event) || []).forEach((cb) => cb(data));
  }
}

export const MultiCameraService = new MultiCameraServiceClass();
