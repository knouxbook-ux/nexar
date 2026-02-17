/**
 * StreamingService - Live streaming support
 * YouTube, Twitch, Facebook Live streaming with adaptive bitrate
 */

export type StreamPlatform = "youtube" | "twitch" | "facebook" | "custom";
export type StreamQuality = "480p" | "720p" | "1080p" | "1440p";
export type StreamStatus =
  | "idle"
  | "connecting"
  | "live"
  | "paused"
  | "error"
  | "ended";

export interface StreamConfig {
  platform: StreamPlatform;
  rtmpUrl?: string;
  streamKey: string;
  quality: StreamQuality;
  frameRate: 30 | 60;
  videoBitrate: number; // kbps
  audioBitrate: number; // kbps
  title?: string;
  description?: string;
  isPrivate?: boolean;
  adaptiveBitrate: boolean;
  lowLatencyMode: boolean;
}

export interface StreamMetrics {
  status: StreamStatus;
  duration: number;
  viewerCount: number;
  bitrate: number;
  fps: number;
  droppedFrames: number;
  networkLatency: number;
  bufferHealth: number; // 0–100
  uploadSpeed: number; // kbps
}

export interface StreamingAccount {
  platform: StreamPlatform;
  username: string;
  accessToken: string;
  channelId: string;
  connected: boolean;
}

const PLATFORM_RTMP: Record<StreamPlatform, string> = {
  youtube: "rtmp://a.rtmp.youtube.com/live2",
  twitch: "rtmp://live.twitch.tv/live",
  facebook: "rtmps://live-api-s.facebook.com:443/rtmp",
  custom: "",
};

const QUALITY_SETTINGS: Record<
  StreamQuality,
  { width: number; height: number; bitrate: number }
> = {
  "480p": { width: 854, height: 480, bitrate: 2500 },
  "720p": { width: 1280, height: 720, bitrate: 4500 },
  "1080p": { width: 1920, height: 1080, bitrate: 8000 },
  "1440p": { width: 2560, height: 1440, bitrate: 16000 },
};

class StreamingServiceClass {
  private config: StreamConfig | null = null;
  private metrics: StreamMetrics = {
    status: "idle",
    duration: 0,
    viewerCount: 0,
    bitrate: 0,
    fps: 60,
    droppedFrames: 0,
    networkLatency: 0,
    bufferHealth: 100,
    uploadSpeed: 0,
  };
  private listeners: Map<string, Function[]> = new Map();
  private streamInterval: ReturnType<typeof setInterval> | null = null;
  private startTime: number = 0;

  async initialize(config: StreamConfig): Promise<void> {
    this.config = config;
    const settings = QUALITY_SETTINGS[config.quality];

    console.log("[StreamingService] Initialized with config:", {
      platform: config.platform,
      quality: config.quality,
      resolution: `${settings.width}x${settings.height}`,
      bitrate: `${config.videoBitrate} kbps`,
    });

    this.emit("initialized", { config, settings });
  }

  async startStream(): Promise<void> {
    if (!this.config) {
      throw new Error("Stream not initialized");
    }

    this.metrics.status = "connecting";
    this.emit("statusChanged", "connecting");

    // Simulate connection delay
    await new Promise((resolve) => setTimeout(resolve, 1000));

    this.metrics.status = "live";
    this.startTime = Date.now();
    this.emit("statusChanged", "live");

    // Start metrics update loop
    this.streamInterval = setInterval(() => {
      this.updateMetrics();
    }, 1000);

    console.log("[StreamingService] Stream started");
  }

  async stopStream(): Promise<void> {
    if (this.streamInterval) {
      clearInterval(this.streamInterval);
      this.streamInterval = null;
    }

    this.metrics.status = "ended";
    this.emit("statusChanged", "ended");
    console.log("[StreamingService] Stream stopped");
  }

  async pauseStream(): Promise<void> {
    this.metrics.status = "paused";
    this.emit("statusChanged", "paused");
  }

  async resumeStream(): Promise<void> {
    this.metrics.status = "live";
    this.emit("statusChanged", "live");
  }

  setQuality(quality: StreamQuality): void {
    if (!this.config) return;
    this.config.quality = quality;
    const settings = QUALITY_SETTINGS[quality];
    this.metrics.bitrate = settings.bitrate;
    this.emit("qualityChanged", quality);
  }

  getMetrics(): StreamMetrics {
    return { ...this.metrics };
  }

  getConfig(): StreamConfig | null {
    return this.config ? { ...this.config } : null;
  }

  private updateMetrics(): void {
    if (this.metrics.status !== "live") return;

    // Update duration
    this.metrics.duration = Math.floor((Date.now() - this.startTime) / 1000);

    // Simulate metrics
    this.metrics.viewerCount = Math.floor(Math.random() * 1000) + 10;
    this.metrics.fps = this.config?.frameRate || 60;
    this.metrics.droppedFrames = Math.floor(Math.random() * 5);
    this.metrics.networkLatency = Math.floor(Math.random() * 100) + 20;
    this.metrics.bufferHealth = Math.max(
      50,
      100 - Math.random() * 30
    );
    this.metrics.uploadSpeed = (this.config?.videoBitrate || 4500) +
      Math.floor(Math.random() * 1000) -
      500;

    this.emit("metricsUpdated", { ...this.metrics });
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

export const StreamingService = new StreamingServiceClass();
