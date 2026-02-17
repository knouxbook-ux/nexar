import { ScrollView, Text, View, Pressable, Switch } from "react-native";
import { ScreenContainer } from "@/components/screen-container";
import { useState, useEffect } from "react";
import { screenRecordingService, RecordingStatus } from "@/lib/services/screen-recording-service";
import { useLanguage } from "@/lib/language-context";
import { cn } from "@/lib/utils";

export default function ScreenRecordingScreen() {
  const { t } = useLanguage();
  const [isRecording, setIsRecording] = useState(false);
  const [status, setStatus] = useState<RecordingStatus>({
    isRecording: false,
    duration: 0,
    fileSize: 0,
    resolution: "1080p",
    frameRate: 30,
  });
  const [resolution, setResolution] = useState<"720p" | "1080p" | "4K">("1080p");
  const [frameRate, setFrameRate] = useState<24 | 30 | 60>(30);
  const [includeAudio, setIncludeAudio] = useState(true);

  useEffect(() => {
    const progressListener = (newStatus: RecordingStatus) => {
      setStatus(newStatus);
    };

    screenRecordingService.on("recordingProgress", progressListener);

    return () => {
      screenRecordingService.off("recordingProgress", progressListener);
    };
  }, []);

  const formatTime = (ms: number) => {
    const seconds = Math.floor(ms / 1000);
    const minutes = Math.floor(seconds / 60);
    const hours = Math.floor(minutes / 60);
    return `${hours.toString().padStart(2, "0")}:${(minutes % 60).toString().padStart(2, "0")}:${(seconds % 60).toString().padStart(2, "0")}`;
  };

  const formatFileSize = (bytes: number) => {
    if (bytes === 0) return "0 B";
    const k = 1024;
    const sizes = ["B", "KB", "MB", "GB"];
    const i = Math.floor(Math.log(bytes) / Math.log(k));
    return Math.round((bytes / Math.pow(k, i)) * 100) / 100 + " " + sizes[i];
  };

  const handleStartRecording = async () => {
    try {
      await screenRecordingService.startRecording({
        resolution,
        frameRate,
        includeAudio,
        audioSource: includeAudio ? "both" : "internal",
      });
      setIsRecording(true);
    } catch (error) {
      console.error("Failed to start recording:", error);
    }
  };

  const handleStopRecording = async () => {
    try {
      await screenRecordingService.stopRecording();
      setIsRecording(false);
    } catch (error) {
      console.error("Failed to stop recording:", error);
    }
  };

  return (
    <ScreenContainer className="p-4">
      <ScrollView contentContainerStyle={{ flexGrow: 1 }}>
        <View className="gap-6">
          {/* Header */}
          <View className="gap-2">
            <Text className="text-3xl font-bold text-foreground">{t.screenRecording.title}</Text>
            <Text className="text-base text-muted">{t.screenRecording.subtitle}</Text>
          </View>

          {/* Status Card */}
          <View className="bg-surface rounded-2xl p-6 border border-border gap-4">
            <View className="gap-2">
              <Text className="text-sm text-muted">{t.screenRecording.duration}</Text>
              <Text className="text-3xl font-bold text-primary">{formatTime(status.duration)}</Text>
            </View>
            <View className="flex-row gap-4">
              <View className="flex-1">
                <Text className="text-xs text-muted mb-1">{t.screenRecording.fileSize}</Text>
                <Text className="text-lg font-semibold text-foreground">{formatFileSize(status.fileSize)}</Text>
              </View>
              <View className="flex-1">
                <Text className="text-xs text-muted mb-1">{t.screenRecording.resolution}</Text>
                <Text className="text-lg font-semibold text-foreground">{status.resolution}</Text>
              </View>
            </View>
          </View>

          {/* Settings */}
          <View className="bg-surface rounded-2xl p-6 border border-border gap-4">
            <Text className="text-lg font-semibold text-foreground">{t.screenRecording.settings}</Text>

            {/* Resolution */}
            <View className="gap-2">
              <Text className="text-sm text-muted">{t.screenRecording.resolution}</Text>
              <View className="flex-row gap-2">
                {(["720p", "1080p", "4K"] as const).map((res) => (
                  <Pressable
                    key={res}
                    onPress={() => setResolution(res)}
                    className={cn(
                      "flex-1 py-2 px-3 rounded-lg border",
                      resolution === res
                        ? "bg-primary border-primary"
                        : "bg-background border-border"
                    )}
                  >
                    <Text
                      className={cn(
                        "text-center font-semibold",
                        resolution === res ? "text-background" : "text-foreground"
                      )}
                    >
                      {res}
                    </Text>
                  </Pressable>
                ))}
              </View>
            </View>

            {/* Frame Rate */}
            <View className="gap-2">
              <Text className="text-sm text-muted">{t.screenRecording.frameRate}</Text>
              <View className="flex-row gap-2">
                {([24, 30, 60] as const).map((fps) => (
                  <Pressable
                    key={fps}
                    onPress={() => setFrameRate(fps)}
                    className={cn(
                      "flex-1 py-2 px-3 rounded-lg border",
                      frameRate === fps
                        ? "bg-primary border-primary"
                        : "bg-background border-border"
                    )}
                  >
                    <Text
                      className={cn(
                        "text-center font-semibold",
                        frameRate === fps ? "text-background" : "text-foreground"
                      )}
                    >
                      {fps}
                    </Text>
                  </Pressable>
                ))}
              </View>
            </View>

            {/* Audio Toggle */}
            <View className="flex-row items-center justify-between">
              <Text className="text-sm text-muted">{t.screenRecording.includeAudio}</Text>
              <Switch
                value={includeAudio}
                onValueChange={setIncludeAudio}
                disabled={isRecording}
              />
            </View>
          </View>

          {/* Action Buttons */}
          <View className="gap-3">
            {!isRecording ? (
              <Pressable
                onPress={handleStartRecording}
                className="bg-primary py-4 px-6 rounded-full active:opacity-80"
              >
                <Text className="text-center text-base font-semibold text-background">
                  {t.screenRecording.startRecording}
                </Text>
              </Pressable>
            ) : (
              <Pressable
                onPress={handleStopRecording}
                className="bg-error py-4 px-6 rounded-full active:opacity-80"
              >
                <Text className="text-center text-base font-semibold text-background">
                  {t.screenRecording.stopRecording}
                </Text>
              </Pressable>
            )}
          </View>
        </View>
      </ScrollView>
    </ScreenContainer>
  );
}
