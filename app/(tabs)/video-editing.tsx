import { ScrollView, Text, View, Pressable } from "react-native";
import { ScreenContainer } from "@/components/screen-container";
import { useState } from "react";
import { videoEditingService } from "@/lib/services/video-editing-service";
import { useLanguage } from "@/lib/language-context";
import { cn } from "@/lib/utils";

export default function VideoEditingScreen() {
  const [isProcessing, setIsProcessing] = useState(false);
  const [progress, setProgress] = useState(0);
  const [brightness] = useState(0);
  const [contrast] = useState(0);
  const [saturation] = useState(0);
  const [speed] = useState(1);
  const [transition, setTransition] = useState<"fade" | "slide" | "dissolve" | "none">("fade");
  const [quality, setQuality] = useState<"low" | "medium" | "high" | "4k">("high");
  const { t } = useLanguage();

  const handleApplyColorCorrection = async () => {
    setIsProcessing(true);
    setProgress(0);

    try {
      videoEditingService.on("progressUpdate", ({ progress }) => {
        setProgress(progress);
      });

      await videoEditingService.applyColorCorrection("sample_video.mp4", {
        brightness,
        contrast,
        saturation,
      });
      setIsProcessing(false);
    } catch (error) {
      console.error("Failed to apply color correction:", error);
      setIsProcessing(false);
    }
  };

  const handleExportVideo = async () => {
    setIsProcessing(true);
    setProgress(0);

    try {
      videoEditingService.on("progressUpdate", ({ progress }) => {
        setProgress(progress);
      });

      await videoEditingService.exportVideo("sample_video.mp4", {
        quality,
        format: "mp4",
      });
      setIsProcessing(false);
    } catch (error) {
      console.error("Failed to export video:", error);
      setIsProcessing(false);
    }
  };

  const transitionLabels = {
    fade: t.videoEditing.fade,
    slide: t.videoEditing.slide,
    dissolve: t.videoEditing.dissolve,
    none: t.videoEditing.none,
  };

  const qualityLabels = {
    low: t.videoEditing.low,
    medium: t.videoEditing.medium,
    high: t.videoEditing.high,
    "4k": t.videoEditing["4k"],
  };

  return (
    <ScreenContainer className="p-4">
      <ScrollView contentContainerStyle={{ flexGrow: 1 }}>
        <View className="gap-6">
          {/* Header */}
          <View className="gap-2">
            <Text className="text-3xl font-bold text-foreground">{t.videoEditing.title}</Text>
            <Text className="text-base text-muted">{t.videoEditing.subtitle}</Text>
          </View>

          {/* Progress Indicator */}
          {isProcessing && (
            <View className="bg-surface rounded-2xl p-6 border border-border gap-3">
              <Text className="text-sm text-muted">{t.videoEditing.processing}</Text>
              <View className="bg-background rounded-full h-2 overflow-hidden">
                <View
                  className="bg-primary h-full"
                  style={{ width: `${progress}%` }}
                />
              </View>
              <Text className="text-sm font-semibold text-foreground">{Math.round(progress)}%</Text>
            </View>
          )}

          {/* Color Correction */}
          <View className="bg-surface rounded-2xl p-6 border border-border gap-4">
            <Text className="text-lg font-semibold text-foreground">{t.videoEditing.colorCorrection}</Text>

            {/* Brightness */}
            <View className="gap-2">
              <View className="flex-row items-center justify-between">
                <Text className="text-sm text-muted">{t.videoEditing.brightness}</Text>
                <Text className="text-sm font-semibold text-foreground">{brightness.toFixed(1)}</Text>
              </View>
              <View className="bg-background rounded-full h-2 overflow-hidden">
                <View
                  className="bg-primary h-full"
                  style={{ width: `${((brightness + 100) / 200) * 100}%` }}
                />
              </View>
            </View>

            {/* Contrast */}
            <View className="gap-2">
              <View className="flex-row items-center justify-between">
                <Text className="text-sm text-muted">{t.videoEditing.contrast}</Text>
                <Text className="text-sm font-semibold text-foreground">{contrast.toFixed(1)}</Text>
              </View>
              <View className="bg-background rounded-full h-2 overflow-hidden">
                <View
                  className="bg-primary h-full"
                  style={{ width: `${((contrast + 100) / 200) * 100}%` }}
                />
              </View>
            </View>

            {/* Saturation */}
            <View className="gap-2">
              <View className="flex-row items-center justify-between">
                <Text className="text-sm text-muted">{t.videoEditing.saturation}</Text>
                <Text className="text-sm font-semibold text-foreground">{saturation.toFixed(1)}</Text>
              </View>
              <View className="bg-background rounded-full h-2 overflow-hidden">
                <View
                  className="bg-primary h-full"
                  style={{ width: `${((saturation + 100) / 200) * 100}%` }}
                />
              </View>
            </View>
          </View>

          {/* Speed Control */}
          <View className="bg-surface rounded-2xl p-6 border border-border gap-4">
            <View className="flex-row items-center justify-between">
              <Text className="text-lg font-semibold text-foreground">{t.videoEditing.speedControl}</Text>
              <Text className="text-sm font-semibold text-primary">{speed.toFixed(2)}x</Text>
            </View>
            <View className="bg-background rounded-full h-2 overflow-hidden">
              <View
                className="bg-primary h-full"
                style={{ width: `${((speed - 0.25) / 1.75) * 100}%` }}
              />
            </View>
          </View>

          {/* Transition */}
          <View className="bg-surface rounded-2xl p-6 border border-border gap-3">
            <Text className="text-lg font-semibold text-foreground">{t.videoEditing.transition}</Text>
            <View className="flex-row gap-2 flex-wrap">
              {(["fade", "slide", "dissolve", "none"] as const).map((trans) => (
                <Pressable
                  key={trans}
                  onPress={() => setTransition(trans)}
                  className={cn(
                    "flex-1 min-w-[45%] py-2 px-3 rounded-lg border",
                    transition === trans
                      ? "bg-primary border-primary"
                      : "bg-background border-border"
                  )}
                  disabled={isProcessing}
                >
                  <Text
                    className={cn(
                      "text-center text-sm font-semibold",
                      transition === trans ? "text-background" : "text-foreground"
                    )}
                  >
                    {transitionLabels[trans]}
                  </Text>
                </Pressable>
              ))}
            </View>
          </View>

          {/* Export Quality */}
          <View className="bg-surface rounded-2xl p-6 border border-border gap-3">
            <Text className="text-lg font-semibold text-foreground">{t.videoEditing.exportQuality}</Text>
            <View className="flex-row gap-2 flex-wrap">
              {(["low", "medium", "high", "4k"] as const).map((q) => (
                <Pressable
                  key={q}
                  onPress={() => setQuality(q)}
                  className={cn(
                    "flex-1 min-w-[45%] py-2 px-3 rounded-lg border uppercase",
                    quality === q
                      ? "bg-primary border-primary"
                      : "bg-background border-border"
                  )}
                  disabled={isProcessing}
                >
                  <Text
                    className={cn(
                      "text-center text-sm font-semibold",
                      quality === q ? "text-background" : "text-foreground"
                    )}
                  >
                    {qualityLabels[q]}
                  </Text>
                </Pressable>
              ))}
            </View>
          </View>

          {/* Action Buttons */}
          <View className="gap-2">
            <Pressable
              onPress={handleApplyColorCorrection}
              disabled={isProcessing}
              className={cn(
                "py-3 px-6 rounded-full",
                isProcessing ? "bg-muted" : "bg-primary active:opacity-80"
              )}
            >
              <Text className="text-center text-base font-semibold text-background">
                {t.videoEditing.applyColorCorrection}
              </Text>
            </Pressable>

            <Pressable
              onPress={handleExportVideo}
              disabled={isProcessing}
              className={cn(
                "py-3 px-6 rounded-full",
                isProcessing ? "bg-muted" : "bg-primary active:opacity-80"
              )}
            >
              <Text className="text-center text-base font-semibold text-background">
                {t.videoEditing.exportVideo}
              </Text>
            </Pressable>
          </View>
        </View>
      </ScrollView>
    </ScreenContainer>
  );
}
