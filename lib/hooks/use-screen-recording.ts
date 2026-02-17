/**
 * Hook لاستخدام خدمة تسجيل الشاشة
 * يوفر واجهة سهلة لبدء وإيقاف التسجيل
 */

import { useState, useCallback } from "react";
import { screenRecordingService, RecordingStatus, RecordingOptions } from "@/lib/services/screen-recording-service";

export function useScreenRecording() {
  const [status, setStatus] = useState<RecordingStatus>({
    isRecording: false,
    duration: 0,
    fileSize: 0,
    resolution: "1080p",
    frameRate: 30,
  });
  const [error, setError] = useState<string | null>(null);

  const startRecording = useCallback(async (options?: Partial<RecordingOptions>) => {
    try {
      setError(null);
      const path = await screenRecordingService.startRecording(options);
      setStatus((prev) => ({
        ...prev,
        isRecording: true,
        resolution: options?.resolution || prev.resolution,
        frameRate: options?.frameRate || prev.frameRate,
      }));
      return path;
    } catch (err) {
      const message = err instanceof Error ? err.message : "Failed to start recording";
      setError(message);
      throw err;
    }
  }, []);

  const stopRecording = useCallback(async () => {
    try {
      setError(null);
      const path = await screenRecordingService.stopRecording();
      setStatus((prev) => ({
        ...prev,
        isRecording: false,
      }));
      return path;
    } catch (err) {
      const message = err instanceof Error ? err.message : "Failed to stop recording";
      setError(message);
      throw err;
    }
  }, []);

  const pauseRecording = useCallback(() => {
    try {
      setError(null);
      screenRecordingService.pauseRecording();
    } catch (err) {
      const message = err instanceof Error ? err.message : "Failed to pause recording";
      setError(message);
    }
  }, []);

  const resumeRecording = useCallback(() => {
    try {
      setError(null);
      screenRecordingService.resumeRecording();
    } catch (err) {
      const message = err instanceof Error ? err.message : "Failed to resume recording";
      setError(message);
    }
  }, []);

  const getRecordings = useCallback(async () => {
    try {
      setError(null);
      return await screenRecordingService.getRecordings();
    } catch (err) {
      const message = err instanceof Error ? err.message : "Failed to get recordings";
      setError(message);
      return [];
    }
  }, []);

  return {
    status,
    error,
    startRecording,
    stopRecording,
    pauseRecording,
    resumeRecording,
    getRecordings,
  };
}
