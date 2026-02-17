import { ScrollView, Text, View, Pressable, ActivityIndicator } from "react-native";
import { ScreenContainer } from "@/components/screen-container";
import { useLanguage } from "@/lib/language-context";
import { useState } from "react";
import { AIService } from "@/lib/services/ai-service";

export default function AIFeaturesScreen() {
  const { t, language } = useLanguage();
  const [isProcessing, setIsProcessing] = useState(false);
  const [transcription, setTranscription] = useState<string>("");
  const [subtitles, setSubtitles] = useState<number>(0);
  const [highlights, setHighlights] = useState<number>(0);

  const handleTranscribe = async () => {
    setIsProcessing(true);
    try {
      const result = await AIService.transcribeAudio("sample_audio.mp3");
      setTranscription(result.text);
    } catch (error) {
      console.error("Transcription error:", error);
    } finally {
      setIsProcessing(false);
    }
  };

  const handleGenerateSubtitles = async () => {
    setIsProcessing(true);
    try {
      const result = await AIService.transcribeAudio("sample_audio.mp3");
      const subs = await AIService.generateSubtitles(result, language === "ar" ? "ar" : "en");
      setSubtitles(subs.length);
    } catch (error) {
      console.error("Subtitle generation error:", error);
    } finally {
      setIsProcessing(false);
    }
  };

  const handleDetectHighlights = async () => {
    setIsProcessing(true);
    try {
      const result = await AIService.transcribeAudio("sample_audio.mp3");
      const higlights = await AIService.detectHighlights(result);
      setHighlights(higlights.length);
    } catch (error) {
      console.error("Highlight detection error:", error);
    } finally {
      setIsProcessing(false);
    }
  };

  return (
    <ScreenContainer className={`flex-1 ${language === "ar" ? "flex-row-reverse" : ""}`}>
      <ScrollView contentContainerStyle={{ flexGrow: 1 }} className="p-4">
        <View className="gap-6">
          {/* Header */}
          <View className="gap-2">
            <Text className="text-3xl font-bold text-foreground">
              AI Features
            </Text>
            <Text className="text-sm text-muted">
              Advanced AI-powered capabilities
            </Text>
          </View>

          {/* Transcription Card */}
          <View className="bg-surface rounded-2xl p-4 border border-border">
            <Text className="text-lg font-semibold text-foreground mb-3">
              Voice Transcription
            </Text>
            {transcription ? (
              <Text className="text-sm text-muted mb-3 leading-relaxed">
                {transcription}
              </Text>
            ) : (
              <Text className="text-sm text-muted mb-3">
                No transcription yet
              </Text>
            )}
            <Pressable
              onPress={handleTranscribe}
              disabled={isProcessing}
              className={`py-3 rounded-lg items-center ${
                isProcessing ? "bg-gray-400" : "bg-primary"
              }`}
            >
              {isProcessing ? (
                <ActivityIndicator color="#fff" />
              ) : (
                <Text className="text-base font-semibold text-background">
                  Transcribe Audio
                </Text>
              )}
            </Pressable>
          </View>

          {/* Subtitles Card */}
          <View className="bg-surface rounded-2xl p-4 border border-border">
            <Text className="text-lg font-semibold text-foreground mb-3">
              Auto Subtitles
            </Text>
            <View className="bg-background rounded-lg p-3 mb-3">
              <Text className="text-2xl font-bold text-primary">
                {subtitles}
              </Text>
              <Text className="text-xs text-muted">Subtitles Generated</Text>
            </View>
            <Pressable
              onPress={handleGenerateSubtitles}
              disabled={isProcessing}
              className={`py-3 rounded-lg items-center ${
                isProcessing ? "bg-gray-400" : "bg-primary"
              }`}
            >
              {isProcessing ? (
                <ActivityIndicator color="#fff" />
              ) : (
                <Text className="text-base font-semibold text-background">
                  Generate Subtitles
                </Text>
              )}
            </Pressable>
          </View>

          {/* Highlights Card */}
          <View className="bg-surface rounded-2xl p-4 border border-border">
            <Text className="text-lg font-semibold text-foreground mb-3">
              Auto Highlights
            </Text>
            <View className="bg-background rounded-lg p-3 mb-3">
              <Text className="text-2xl font-bold text-primary">
                {highlights}
              </Text>
              <Text className="text-xs text-muted">Highlights Detected</Text>
            </View>
            <Pressable
              onPress={handleDetectHighlights}
              disabled={isProcessing}
              className={`py-3 rounded-lg items-center ${
                isProcessing ? "bg-gray-400" : "bg-primary"
              }`}
            >
              {isProcessing ? (
                <ActivityIndicator color="#fff" />
              ) : (
                <Text className="text-base font-semibold text-background">
                  Detect Highlights
                </Text>
              )}
            </Pressable>
          </View>

          {/* Features List */}
          <View className="bg-surface rounded-2xl p-4 border border-border">
            <Text className="text-lg font-semibold text-foreground mb-3">
              Available Features
            </Text>
            <View className="gap-2">
              {[
                "Voice-to-Text Transcription",
                "Auto Subtitle Generation",
                "Highlight Detection",
                "Scene Analysis",
                "Audio Enhancement",
                "Text Translation",
              ].map((feature, i) => (
                <View key={i} className="flex-row items-center gap-2">
                  <View className="w-2 h-2 rounded-full bg-primary" />
                  <Text className="text-sm text-foreground">{feature}</Text>
                </View>
              ))}
            </View>
          </View>
        </View>
      </ScrollView>
    </ScreenContainer>
  );
}
