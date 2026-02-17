/**
 * Hook لاستخدام خدمة تعديل الفيديو المتقدمة
 */

import { useState, useCallback } from "react";
import {
  advancedVideoService,
  VideoComposition,
  AdvancedVideoSettings,
  VideoFilter,
  VideoEffect,
  VideoAudio,
  VideoText,
} from "@/lib/services/advanced-video-service";

export function useAdvancedVideo() {
  const [isProcessing, setIsProcessing] = useState(false);
  const [progress, setProgress] = useState(0);
  const [error, setError] = useState<string | null>(null);
  const [compositions, setCompositions] = useState<VideoComposition[]>([]);

  const createComposition = useCallback(
    async (name: string, width?: number, height?: number) => {
      try {
        setError(null);
        const composition = advancedVideoService.createComposition(
          name,
          width,
          height
        );
        setCompositions(advancedVideoService.listCompositions());
        return composition;
      } catch (err) {
        const message =
          err instanceof Error ? err.message : "Failed to create composition";
        setError(message);
        throw err;
      }
    },
    []
  );

  const addVideoLayer = useCallback(
    async (compositionId: string, source: string, startTime?: number, duration?: number) => {
      try {
        setError(null);
        const layer = advancedVideoService.addVideoLayer(
          compositionId,
          source,
          startTime,
          duration
        );
        setCompositions(advancedVideoService.listCompositions());
        return layer;
      } catch (err) {
        const message =
          err instanceof Error ? err.message : "Failed to add video layer";
        setError(message);
        throw err;
      }
    },
    []
  );

  const addTextLayer = useCallback(
    async (compositionId: string, text: VideoText) => {
      try {
        setError(null);
        const textLayer = advancedVideoService.addTextLayer(compositionId, text);
        setCompositions(advancedVideoService.listCompositions());
        return textLayer;
      } catch (err) {
        const message =
          err instanceof Error ? err.message : "Failed to add text layer";
        setError(message);
        throw err;
      }
    },
    []
  );

  const addAudioTrack = useCallback(
    async (compositionId: string, audio: VideoAudio) => {
      try {
        setError(null);
        const audioTrack = advancedVideoService.addAudioTrack(
          compositionId,
          audio
        );
        setCompositions(advancedVideoService.listCompositions());
        return audioTrack;
      } catch (err) {
        const message =
          err instanceof Error ? err.message : "Failed to add audio track";
        setError(message);
        throw err;
      }
    },
    []
  );

  const applyColorCorrection = useCallback(
    async (compositionId: string, settings: Partial<AdvancedVideoSettings>) => {
      try {
        setError(null);
        setIsProcessing(true);
        await advancedVideoService.applyColorCorrection(compositionId, settings);
        setCompositions(advancedVideoService.listCompositions());
        setIsProcessing(false);
      } catch (err) {
        const message =
          err instanceof Error ? err.message : "Failed to apply color correction";
        setError(message);
        setIsProcessing(false);
        throw err;
      }
    },
    []
  );

  const addFilter = useCallback(
    async (compositionId: string, filter: VideoFilter) => {
      try {
        setError(null);
        const newFilter = advancedVideoService.addFilter(compositionId, filter);
        setCompositions(advancedVideoService.listCompositions());
        return newFilter;
      } catch (err) {
        const message =
          err instanceof Error ? err.message : "Failed to add filter";
        setError(message);
        throw err;
      }
    },
    []
  );

  const addEffect = useCallback(
    async (compositionId: string, effect: VideoEffect) => {
      try {
        setError(null);
        const newEffect = advancedVideoService.addEffect(compositionId, effect);
        setCompositions(advancedVideoService.listCompositions());
        return newEffect;
      } catch (err) {
        const message =
          err instanceof Error ? err.message : "Failed to add effect";
        setError(message);
        throw err;
      }
    },
    []
  );

  const exportComposition = useCallback(
    async (compositionId: string, format: "mp4" | "mov" | "webm" = "mp4") => {
      try {
        setError(null);
        setIsProcessing(true);
        const outputPath = await advancedVideoService.exportComposition(
          compositionId,
          format
        );
        setIsProcessing(false);
        return outputPath;
      } catch (err) {
        const message =
          err instanceof Error ? err.message : "Failed to export composition";
        setError(message);
        setIsProcessing(false);
        throw err;
      }
    },
    []
  );

  const deleteComposition = useCallback((compositionId: string) => {
    try {
      setError(null);
      advancedVideoService.deleteComposition(compositionId);
      setCompositions(advancedVideoService.listCompositions());
    } catch (err) {
      const message =
        err instanceof Error ? err.message : "Failed to delete composition";
      setError(message);
      throw err;
    }
  }, []);

  return {
    isProcessing,
    progress,
    error,
    compositions,
    createComposition,
    addVideoLayer,
    addTextLayer,
    addAudioTrack,
    applyColorCorrection,
    addFilter,
    addEffect,
    exportComposition,
    deleteComposition,
  };
}
