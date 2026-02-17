/**
 * AnalyticsService - Session analytics and statistics
 */

export interface SessionStats {
  sessionId: string;
  startTime: number;
  endTime?: number;
  duration: number;
  recordingType: "screen" | "audio" | "video" | "stream";
  fileSize: number;
  resolution?: string;
  frameRate?: number;
  audioQuality?: string;
  viewers?: number;
  completedSuccessfully: boolean;
}

export interface DailyStats {
  date: string;
  totalSessions: number;
  totalDuration: number;
  totalFileSize: number;
  averageSessionDuration: number;
  successRate: number;
  recordingTypes: Record<string, number>;
}

export interface Analytics {
  totalSessions: number;
  totalRecordingTime: number;
  totalStorageUsed: number;
  averageSessionDuration: number;
  successRate: number;
  mostUsedFeature: string;
  sessions: SessionStats[];
  dailyStats: DailyStats[];
}

class AnalyticsServiceClass {
  private analytics: Analytics = {
    totalSessions: 0,
    totalRecordingTime: 0,
    totalStorageUsed: 0,
    averageSessionDuration: 0,
    successRate: 100,
    mostUsedFeature: "screen_recording",
    sessions: [],
    dailyStats: [],
  };

  private currentSession: SessionStats | null = null;
  private listeners: Map<string, Function[]> = new Map();

  startSession(recordingType: "screen" | "audio" | "video" | "stream"): string {
    const sessionId = `session_${Date.now()}`;

    this.currentSession = {
      sessionId,
      startTime: Date.now(),
      duration: 0,
      recordingType,
      fileSize: 0,
      completedSuccessfully: false,
    };

    this.emit("sessionStarted", { sessionId, recordingType });
    return sessionId;
  }

  endSession(
    fileSize: number = 0,
    success: boolean = true,
    metadata: any = {}
  ): SessionStats | null {
    if (!this.currentSession) return null;

    const now = Date.now();
    this.currentSession.endTime = now;
    this.currentSession.duration = Math.floor((now - this.currentSession.startTime) / 1000);
    this.currentSession.fileSize = fileSize;
    this.currentSession.completedSuccessfully = success;

    // Add metadata
    if (metadata.resolution) this.currentSession.resolution = metadata.resolution;
    if (metadata.frameRate) this.currentSession.frameRate = metadata.frameRate;
    if (metadata.audioQuality) this.currentSession.audioQuality = metadata.audioQuality;
    if (metadata.viewers) this.currentSession.viewers = metadata.viewers;

    // Update analytics
    this.analytics.totalSessions++;
    this.analytics.totalRecordingTime += this.currentSession.duration;
    this.analytics.totalStorageUsed += fileSize;
    this.analytics.sessions.push(this.currentSession);

    // Update daily stats
    this.updateDailyStats();

    // Calculate average
    this.analytics.averageSessionDuration = Math.floor(
      this.analytics.totalRecordingTime / this.analytics.totalSessions
    );

    // Calculate success rate
    const successfulSessions = this.analytics.sessions.filter(
      (s) => s.completedSuccessfully
    ).length;
    this.analytics.successRate = Math.floor(
      (successfulSessions / this.analytics.totalSessions) * 100
    );

    const session = this.currentSession;
    this.currentSession = null;

    this.emit("sessionEnded", session);
    return session;
  }

  private updateDailyStats(): void {
    if (!this.currentSession) return;

    const today = new Date().toISOString().split("T")[0];
    let dailyStat = this.analytics.dailyStats.find((d) => d.date === today);

    if (!dailyStat) {
      dailyStat = {
        date: today,
        totalSessions: 0,
        totalDuration: 0,
        totalFileSize: 0,
        averageSessionDuration: 0,
        successRate: 100,
        recordingTypes: {},
      };
      this.analytics.dailyStats.push(dailyStat);
    }

    dailyStat.totalSessions++;
    dailyStat.totalDuration += this.currentSession.duration;
    dailyStat.totalFileSize += this.currentSession.fileSize;
    dailyStat.recordingTypes[this.currentSession.recordingType] =
      (dailyStat.recordingTypes[this.currentSession.recordingType] || 0) + 1;
    dailyStat.averageSessionDuration = Math.floor(
      dailyStat.totalDuration / dailyStat.totalSessions
    );
  }

  getAnalytics(): Analytics {
    return JSON.parse(JSON.stringify(this.analytics));
  }

  getSessionStats(sessionId: string): SessionStats | undefined {
    return this.analytics.sessions.find((s) => s.sessionId === sessionId);
  }

  getDailyStats(date: string): DailyStats | undefined {
    return this.analytics.dailyStats.find((d) => d.date === date);
  }

  getRecentSessions(limit: number = 10): SessionStats[] {
    return this.analytics.sessions.slice(-limit);
  }

  getSessionsByType(type: string): SessionStats[] {
    return this.analytics.sessions.filter((s) => s.recordingType === type);
  }

  getTotalStats(): {
    totalSessions: number;
    totalTime: string;
    totalSize: string;
    averageSessionTime: string;
    successRate: number;
  } {
    const totalTime = this.formatDuration(this.analytics.totalRecordingTime);
    const totalSize = this.formatFileSize(this.analytics.totalStorageUsed);
    const averageSessionTime = this.formatDuration(
      this.analytics.averageSessionDuration
    );

    return {
      totalSessions: this.analytics.totalSessions,
      totalTime,
      totalSize,
      averageSessionTime,
      successRate: this.analytics.successRate,
    };
  }

  private formatDuration(seconds: number): string {
    const hours = Math.floor(seconds / 3600);
    const minutes = Math.floor((seconds % 3600) / 60);
    const secs = seconds % 60;

    if (hours > 0) {
      return `${hours}h ${minutes}m`;
    } else if (minutes > 0) {
      return `${minutes}m ${secs}s`;
    } else {
      return `${secs}s`;
    }
  }

  private formatFileSize(bytes: number): string {
    if (bytes === 0) return "0 B";
    const k = 1024;
    const sizes = ["B", "KB", "MB", "GB"];
    const i = Math.floor(Math.log(bytes) / Math.log(k));
    return Math.round((bytes / Math.pow(k, i)) * 100) / 100 + " " + sizes[i];
  }

  clearAnalytics(): void {
    this.analytics = {
      totalSessions: 0,
      totalRecordingTime: 0,
      totalStorageUsed: 0,
      averageSessionDuration: 0,
      successRate: 100,
      mostUsedFeature: "screen_recording",
      sessions: [],
      dailyStats: [],
    };
    this.emit("analyticsCleared", {});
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

export const AnalyticsService = new AnalyticsServiceClass();
