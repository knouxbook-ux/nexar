import { ScrollView, Text, View, Pressable, ActivityIndicator } from "react-native";
import { ScreenContainer } from "@/components/screen-container";
import { useLanguage } from "@/lib/language-context";
import { useState } from "react";
import { EffectsService } from "@/lib/services/effects-service";

export default function EffectsScreen() {
  const { t, language } = useLanguage();
  const [isProcessing, setIsProcessing] = useState(false);
  const [activeEffects, setActiveEffects] = useState<string[]>([]);

  const effects = [
    { name: "Snow", type: "particle", color: "#ffffff" },
    { name: "Rain", type: "particle", color: "#4a90e2" },
    { name: "Confetti", type: "particle", color: "#ff6b6b" },
    { name: "Sparkles", type: "particle", color: "#ffd93d" },
    { name: "Chroma Key", type: "chromakey", color: "#00ff00" },
    { name: "HDR", type: "hdr", color: "#ff9500" },
    { name: "Warm Grade", type: "colorgrade", color: "#ff9500" },
    { name: "Cool Grade", type: "colorgrade", color: "#4a90e2" },
    { name: "Vintage", type: "colorgrade", color: "#8b6914" },
    { name: "Cinematic", type: "colorgrade", color: "#1a1a1a" },
  ];

  const handleApplyEffect = async (effectName: string, effectType: string) => {
    setIsProcessing(true);
    try {
      if (effectType === "particle") {
        await EffectsService.applyParticleEffect("sample_video.mp4", effectName.toLowerCase());
      } else if (effectType === "chromakey") {
        await EffectsService.applyChromaKey("sample_video.mp4", "#00ff00");
      } else if (effectType === "hdr") {
        await EffectsService.applyHDR("sample_video.mp4");
      } else if (effectType === "colorgrade") {
        await EffectsService.applyColorGrade(
          "sample_video.mp4",
          effectName.toLowerCase().replace(" ", "_")
        );
      }

      if (!activeEffects.includes(effectName)) {
        setActiveEffects([...activeEffects, effectName]);
      }
    } catch (error) {
      console.error("Effect error:", error);
    } finally {
      setIsProcessing(false);
    }
  };

  const handleRemoveEffect = (effectName: string) => {
    setActiveEffects(activeEffects.filter((e) => e !== effectName));
  };

  return (
    <ScreenContainer className={`flex-1 ${language === "ar" ? "flex-row-reverse" : ""}`}>
      <ScrollView contentContainerStyle={{ flexGrow: 1 }} className="p-4">
        <View className="gap-6">
          {/* Header */}
          <View className="gap-2">
            <Text className="text-3xl font-bold text-foreground">
              Visual Effects
            </Text>
            <Text className="text-sm text-muted">
              Advanced video effects and filters
            </Text>
          </View>

          {/* Active Effects */}
          {activeEffects.length > 0 && (
            <View className="bg-success/10 rounded-2xl p-4 border border-success">
              <Text className="text-lg font-semibold text-foreground mb-3">
                Active Effects
              </Text>
              <View className="gap-2 flex-row flex-wrap">
                {activeEffects.map((effect) => (
                  <View
                    key={effect}
                    className="bg-success rounded-full px-3 py-1 flex-row items-center gap-2"
                  >
                    <Text className="text-sm font-semibold text-background">
                      {effect}
                    </Text>
                    <Pressable
                      onPress={() => handleRemoveEffect(effect)}
                      className="ml-1"
                    >
                      <Text className="text-base text-background font-bold">×</Text>
                    </Pressable>
                  </View>
                ))}
              </View>
            </View>
          )}

          {/* Effects Grid */}
          <View className="gap-3">
            {effects.map((effect) => (
              <Pressable
                key={effect.name}
                onPress={() => handleApplyEffect(effect.name, effect.type)}
                disabled={isProcessing}
                className="bg-surface rounded-2xl p-4 border border-border active:opacity-70"
              >
                <View className="flex-row items-center justify-between">
                  <View className="flex-row items-center gap-3 flex-1">
                    <View
                      className="w-12 h-12 rounded-lg"
                      style={{ backgroundColor: effect.color }}
                    />
                    <View className="flex-1">
                      <Text className="text-base font-semibold text-foreground">
                        {effect.name}
                      </Text>
                      <Text className="text-xs text-muted capitalize">
                        {effect.type}
                      </Text>
                    </View>
                  </View>
                  {isProcessing ? (
                    <ActivityIndicator color="#0a7ea4" />
                  ) : (
                    <Text className="text-primary font-bold">+</Text>
                  )}
                </View>
              </Pressable>
            ))}
          </View>

          {/* Features Info */}
          <View className="bg-surface rounded-2xl p-4 border border-border">
            <Text className="text-lg font-semibold text-foreground mb-3">
              Effect Categories
            </Text>
            <View className="gap-2">
              <View className="flex-row items-center gap-2">
                <View className="w-3 h-3 rounded-full bg-primary" />
                <Text className="text-sm text-foreground">
                  Particle Effects (Snow, Rain, Confetti)
                </Text>
              </View>
              <View className="flex-row items-center gap-2">
                <View className="w-3 h-3 rounded-full bg-primary" />
                <Text className="text-sm text-foreground">
                  Chroma Key (Green Screen)
                </Text>
              </View>
              <View className="flex-row items-center gap-2">
                <View className="w-3 h-3 rounded-full bg-primary" />
                <Text className="text-sm text-foreground">
                  HDR Processing
                </Text>
              </View>
              <View className="flex-row items-center gap-2">
                <View className="w-3 h-3 rounded-full bg-primary" />
                <Text className="text-sm text-foreground">
                  Color Grading (Presets)
                </Text>
              </View>
            </View>
          </View>
        </View>
      </ScrollView>
    </ScreenContainer>
  );
}
