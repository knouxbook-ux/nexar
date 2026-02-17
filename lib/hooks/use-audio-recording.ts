/**
 * Hook لاستخدام خدمة تسجيل الصوت
 * يوفر واجهة سهلة لبدء وإيقاف تسجيل الصوت
 */

import { useState, useCallback } from "react";
import { audioRecordingService, AudioRecordingStatus, AudioRecordingOptions } from "@/lib/services/audio-recording-service";

export function useAudioRecording() {
  const [status, setStatus] = useState<AudioRecordingStatus>({
    isRecording: false,
    duration: 0,
    level: 0,
    fileSize: 0,
  });
  const [error, setError] = useState<string | null>(null);

  const startRecording = useCallback(async (options?: Partial<AudioRecordingOptions>) => {
    try {
      setError(null);
      const path = await audioRecordingService.startRecording(options);
      setStatus((prev) => ({
        ...prev,
        isRecording: true,
      }));
      return path;
    } catch (err) {
      const message = err instanceof Error ? err.message : "Failed to start audio recording";
      setError(message);
      throw err;
    }
  }, []);

  const stopRecording = useCallback(async () => {
    try {
      setError(null);
      const path = await audioRecordingService.stopRecording();
      setStatus((prev) => ({
        ...prev,
        isRecording: false,
      }));
      return path;
    } catch (err) {
      const message = err instanceof Error ? err.message : "Failed to stop audio recording";
      setError(message);
      throw err;
    }
  }, []);

  const pauseRecording = useCallback(() => {
    try {
      setError(null);
      audioRecordingService.pauseRecording();
    } catch (err) {
      const message = err instanceof Error ? err.message : "Failed to pause audio recording";
      setError(message);
    }
  }, []);

  const resumeRecording = useCallback(() => {
    try {
      setError(null);
      audioRecordingService.resumeRecording();
    } catch (err) {
      const message = err instanceof Error ? err.message : "Failed to resume audio recording";
      setError(message);
    }
  }, []);

  const getRecordings = useCallback(async () => {
    try {
      setError(null);
      return await audioRecordingService.getRecordings();
    } catch (err) {
      const message = err instanceof Error ? err.message : "Failed to get audio recordings";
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
