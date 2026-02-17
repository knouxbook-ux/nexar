/**
 * Hook لاستخدام خدمة تحرير الفيديو
 * يوفر واجهة سهلة لتحرير الفيديو وتطبيق التأثيرات
 */

import { useState, useCallback } from "react";
import { videoEditingService, VideoEditingOptions, VideoExportOptions } from "@/lib/services/video-editing-service";

export function useVideoEditing() {
  const [isProcessing, setIsProcessing] = useState(false);
  const [progress, setProgress] = useState(0);
  const [error, setError] = useState<string | null>(null);

  const trimVideo = useCallback(
    async (inputPath: string, startTime: number, endTime: number) => {
      try {
        setError(null);
        setIsProcessing(true);
        const result = await videoEditingService.trimVideo(inputPath, startTime, endTime);
        setIsProcessing(false);
        return result;
      } catch (err) {
        const message = err instanceof Error ? err.message : "Failed to trim video";
        setError(message);
        setIsProcessing(false);
        throw err;
      }
    },
    []
  );

  const mergeVideos = useCallback(
    async (inputPaths: string[]) => {
      try {
        setError(null);
        setIsProcessing(true);
        const result = await videoEditingService.mergeVideos(inputPaths);
        setIsProcessing(false);
        return result;
      } catch (err) {
        const message = err instanceof Error ? err.message : "Failed to merge videos";
        setError(message);
        setIsProcessing(false);
        throw err;
      }
    },
    []
  );

  const colorCorrection = useCallback(
    async (inputPath: string, options: VideoEditingOptions) => {
      try {
        setError(null);
        setIsProcessing(true);
        const result = await videoEditingService.applyColorCorrection(inputPath, options);
        setIsProcessing(false);
        return result;
      } catch (err) {
        const message = err instanceof Error ? err.message : "Failed to apply color correction";
        setError(message);
        setIsProcessing(false);
        throw err;
      }
    },
    []
  );

  const addTransition = useCallback(
    async (inputPaths: string[], transitionType: "fade" | "slide" | "dissolve") => {
      try {
        setError(null);
        setIsProcessing(true);
        const result = await videoEditingService.addTransition(inputPaths, transitionType);
        setIsProcessing(false);
        return result;
      } catch (err) {
        const message = err instanceof Error ? err.message : "Failed to add transition";
        setError(message);
        setIsProcessing(false);
        throw err;
      }
    },
    []
  );

  const exportVideo = useCallback(
    async (inputPath: string, options: VideoExportOptions) => {
      try {
        setError(null);
        setIsProcessing(true);
        const result = await videoEditingService.exportVideo(inputPath, options);
        setIsProcessing(false);
        return result;
      } catch (err) {
        const message = err instanceof Error ? err.message : "Failed to export video";
        setError(message);
        setIsProcessing(false);
        throw err;
      }
    },
    []
  );

  const getEditedVideos = useCallback(async () => {
    try {
      setError(null);
      return await videoEditingService.getEditedVideos();
    } catch (err) {
      const message = err instanceof Error ? err.message : "Failed to get edited videos";
      setError(message);
      return [];
    }
  }, []);

  return {
    isProcessing,
    progress,
    error,
    trimVideo,
    mergeVideos,
    colorCorrection,
    addTransition,
    exportVideo,
    getEditedVideos,
  };
}
