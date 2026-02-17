import { ScrollView, Text, View, Pressable, Switch } from "react-native";
import { ScreenContainer } from "@/components/screen-container";
import { useState, useEffect } from "react";
import { audioRecordingService, AudioRecordingStatus } from "@/lib/services/audio-recording-service";
import { useLanguage } from "@/lib/language-context";
import { cn } from "@/lib/utils";

export default function AudioRecordingScreen() {
  const [isRecording, setIsRecording] = useState(false);
  const [status, setStatus] = useState<AudioRecordingStatus>({
    isRecording: false,
    duration: 0,
    level: 0,
    fileSize: 0,
  });
  const [audioSource, setAudioSource] = useState<"microphone" | "system" | "both">("microphone");
  const [noiseReduction, setNoiseReduction] = useState(true);
  const [normalization, setNormalization] = useState(true);
  const { t } = useLanguage();

  useEffect(() => {
    const levelListener = (newStatus: AudioRecordingStatus) => {
      setStatus(newStatus);
    };

    audioRecordingService.on("levelUpdate", levelListener);

    return () => {
      audioRecordingService.off("levelUpdate", levelListener);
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
      await audioRecordingService.startRecording({
        audioSource,
        noiseReduction,
        normalization,
        sampleRate: 48000,
      });
      setIsRecording(true);
    } catch (error) {
      console.error("Failed to start recording:", error);
    }
  };

  const handleStopRecording = async () => {
    try {
      await audioRecordingService.stopRecording();
      setIsRecording(false);
    } catch (error) {
      console.error("Failed to stop recording:", error);
    }
  };

  const audioSourceLabels = {
    microphone: t.audioRecording.microphone,
    system: t.audioRecording.system,
    both: t.audioRecording.both,
  };

  return (
    <ScreenContainer className="p-4">
      <ScrollView contentContainerStyle={{ flexGrow: 1 }}>
        <View className="gap-6">
          {/* Header */}
          <View className="gap-2">
            <Text className="text-3xl font-bold text-foreground">{t.audioRecording.title}</Text>
            <Text className="text-base text-muted">{t.audioRecording.subtitle}</Text>
          </View>

          {/* Status Card */}
          <View className="bg-surface rounded-2xl p-6 border border-border gap-4">
            <View className="gap-2">
              <Text className="text-sm text-muted">{t.audioRecording.duration}</Text>
              <Text className="text-3xl font-bold text-primary">{formatTime(status.duration)}</Text>
            </View>

            {/* Audio Level Visualization */}
            <View className="gap-2">
              <Text className="text-xs text-muted">{t.audioRecording.audioLevel}</Text>
              <View className="bg-background rounded-full h-2 overflow-hidden">
                <View
                  className="bg-primary h-full"
                  style={{ width: `${Math.min(status.level, 100)}%` }}
                />
              </View>
              <Text className="text-xs text-muted text-right">{Math.round(status.level)}%</Text>
            </View>

            <View className="flex-row gap-4">
              <View className="flex-1">
                <Text className="text-xs text-muted mb-1">{t.audioRecording.fileSize}</Text>
                <Text className="text-lg font-semibold text-foreground">{formatFileSize(status.fileSize)}</Text>
              </View>
            </View>
          </View>

          {/* Settings */}
          <View className="bg-surface rounded-2xl p-6 border border-border gap-4">
            <Text className="text-lg font-semibold text-foreground">{t.audioRecording.settings}</Text>

            {/* Audio Source */}
            <View className="gap-2">
              <Text className="text-sm text-muted">{t.audioRecording.audioSource}</Text>
              <View className="gap-2">
                {(["microphone", "system", "both"] as const).map((source) => (
                  <Pressable
                    key={source}
                    onPress={() => setAudioSource(source)}
                    className={cn(
                      "py-3 px-4 rounded-lg border flex-row items-center gap-3",
                      audioSource === source
                        ? "bg-primary border-primary"
                        : "bg-background border-border"
                    )}
                    disabled={isRecording}
                  >
                    <View
                      className={cn(
                        "w-4 h-4 rounded-full border-2",
                        audioSource === source
                          ? "bg-background border-background"
                          : "border-muted"
                      )}
                    />
                    <Text
                      className={cn(
                        "text-sm font-semibold",
                        audioSource === source ? "text-background" : "text-foreground"
                      )}
                    >
                      {audioSourceLabels[source]}
                    </Text>
                  </Pressable>
                ))}
              </View>
            </View>

            {/* Noise Reduction */}
            <View className="flex-row items-center justify-between">
              <Text className="text-sm text-muted">{t.audioRecording.noiseReduction}</Text>
              <Switch
                value={noiseReduction}
                onValueChange={setNoiseReduction}
                disabled={isRecording}
              />
            </View>

            {/* Normalization */}
            <View className="flex-row items-center justify-between">
              <Text className="text-sm text-muted">{t.audioRecording.normalization}</Text>
              <Switch
                value={normalization}
                onValueChange={setNormalization}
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
                  {t.audioRecording.startRecording}
                </Text>
              </Pressable>
            ) : (
              <Pressable
                onPress={handleStopRecording}
                className="bg-error py-4 px-6 rounded-full active:opacity-80"
              >
                <Text className="text-center text-base font-semibold text-background">
                  {t.audioRecording.stopRecording}
                </Text>
              </Pressable>
            )}
          </View>
        </View>
      </ScrollView>
    </ScreenContainer>
  );
}
