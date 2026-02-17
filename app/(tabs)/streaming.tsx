import { ScrollView, Text, View, Pressable } from "react-native";
import { ScreenContainer } from "@/components/screen-container";
import { useLanguage } from "@/lib/language-context";
import { useState, useEffect } from "react";
import { StreamingService, StreamStatus, StreamQuality } from "@/lib/services/streaming-service";

export default function StreamingScreen() {
  const { t, language } = useLanguage();
  const [status, setStatus] = useState<StreamStatus>("idle");
  const [quality, setQuality] = useState<StreamQuality>("720p");
  const [metrics, setMetrics] = useState({
    duration: 0,
    viewerCount: 0,
    fps: 60,
    uploadSpeed: 0,
  });

  useEffect(() => {
    const handleStatusChange = (newStatus: StreamStatus) => {
      setStatus(newStatus);
    };

    const handleMetricsUpdate = (newMetrics: any) => {
      setMetrics({
        duration: newMetrics.duration,
        viewerCount: newMetrics.viewerCount,
        fps: newMetrics.fps,
        uploadSpeed: newMetrics.uploadSpeed,
      });
    };

    StreamingService.on("statusChanged", handleStatusChange);
    StreamingService.on("metricsUpdated", handleMetricsUpdate);

    return () => {
      StreamingService.off("statusChanged", handleStatusChange);
      StreamingService.off("metricsUpdated", handleMetricsUpdate);
    };
  }, []);

  const handleStartStream = async () => {
    await StreamingService.initialize({
      platform: "youtube",
      streamKey: "demo-stream-key",
      quality,
      frameRate: 60,
      videoBitrate: 4500,
      audioBitrate: 128,
      adaptiveBitrate: true,
      lowLatencyMode: true,
    });
    await StreamingService.startStream();
  };

  const handleStopStream = async () => {
    await StreamingService.stopStream();
  };

  const isLive = status === "live";
  const isConnecting = status === "connecting";

  return (
    <ScreenContainer className={`flex-1 ${language === "ar" ? "flex-row-reverse" : ""}`}>
      <ScrollView contentContainerStyle={{ flexGrow: 1 }} className="p-4">
        <View className="gap-6">
          {/* Header */}
          <View className="gap-2">
            <Text className="text-3xl font-bold text-foreground">
              {t.streaming?.title || "Live Streaming"}
            </Text>
            <Text className="text-sm text-muted">
              {t.streaming?.subtitle || "Stream to YouTube, Twitch, or Facebook"}
            </Text>
          </View>

          {/* Status Card */}
          <View className="bg-surface rounded-2xl p-4 border border-border">
            <View className="flex-row items-center justify-between mb-3">
              <Text className="text-lg font-semibold text-foreground">
                {t.streaming?.status || "Stream Status"}
              </Text>
              <View
                className={`w-3 h-3 rounded-full ${
                  isLive
                    ? "bg-red-500"
                    : isConnecting
                      ? "bg-yellow-500"
                      : "bg-gray-400"
                }`}
              />
            </View>
            <Text className="text-2xl font-bold text-foreground capitalize">
              {status}
            </Text>
          </View>

          {/* Metrics */}
          <View className="gap-3">
            <View className="bg-surface rounded-xl p-3 border border-border">
              <Text className="text-xs text-muted mb-1">
                {t.streaming?.duration || "Duration"}
              </Text>
              <Text className="text-xl font-semibold text-foreground">
                {Math.floor(metrics.duration / 60)}:{String(metrics.duration % 60).padStart(2, "0")}
              </Text>
            </View>

            <View className="flex-row gap-3">
              <View className="flex-1 bg-surface rounded-xl p-3 border border-border">
                <Text className="text-xs text-muted mb-1">
                  {t.streaming?.viewers || "Viewers"}
                </Text>
                <Text className="text-lg font-semibold text-foreground">
                  {metrics.viewerCount}
                </Text>
              </View>

              <View className="flex-1 bg-surface rounded-xl p-3 border border-border">
                <Text className="text-xs text-muted mb-1">FPS</Text>
                <Text className="text-lg font-semibold text-foreground">
                  {metrics.fps}
                </Text>
              </View>
            </View>

            <View className="bg-surface rounded-xl p-3 border border-border">
              <Text className="text-xs text-muted mb-1">
                {t.streaming?.uploadSpeed || "Upload Speed"}
              </Text>
              <Text className="text-lg font-semibold text-foreground">
                {metrics.uploadSpeed} kbps
              </Text>
            </View>
          </View>

          {/* Quality Selection */}
          <View className="gap-2">
            <Text className="text-sm font-semibold text-foreground">
              {t.streaming?.quality || "Quality"}
            </Text>
            <View className="flex-row gap-2 flex-wrap">
              {(["480p", "720p", "1080p", "1440p"] as StreamQuality[]).map((q) => (
                <Pressable
                  key={q}
                  onPress={() => {
                    setQuality(q);
                    StreamingService.setQuality(q);
                  }}
                  className={`px-4 py-2 rounded-lg border ${
                    quality === q
                      ? "bg-primary border-primary"
                      : "bg-surface border-border"
                  }`}
                >
                  <Text
                    className={`font-semibold ${
                      quality === q ? "text-background" : "text-foreground"
                    }`}
                  >
                    {q}
                  </Text>
                </Pressable>
              ))}
            </View>
          </View>

          {/* Control Buttons */}
          <View className="gap-2">
            <Pressable
              onPress={isLive ? handleStopStream : handleStartStream}
              disabled={isConnecting}
              className={`py-4 rounded-xl items-center ${
                isLive
                  ? "bg-red-500"
                  : isConnecting
                    ? "bg-gray-400"
                    : "bg-primary"
              }`}
            >
              <Text className="text-lg font-semibold text-background">
                {isLive
                  ? t.streaming?.stopStream || "Stop Stream"
                  : isConnecting
                    ? t.streaming?.connecting || "Connecting..."
                    : t.streaming?.startStream || "Start Stream"}
              </Text>
            </Pressable>

            {isLive && (
              <Pressable
                onPress={() => StreamingService.pauseStream()}
                className="py-3 rounded-xl items-center bg-surface border border-border"
              >
                <Text className="text-base font-semibold text-foreground">
                  {t.streaming?.pause || "Pause"}
                </Text>
              </Pressable>
            )}
          </View>
        </View>
      </ScrollView>
    </ScreenContainer>
  );
}
