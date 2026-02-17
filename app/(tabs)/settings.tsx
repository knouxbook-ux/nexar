import { ScrollView, Text, View, Pressable, Switch } from "react-native";
import { ScreenContainer } from "@/components/screen-container";
import { AnimatedText } from "@/components/animated-text";
import { useState } from "react";
import { useColorScheme } from "@/hooks/use-color-scheme";
import { useColors } from "@/hooks/use-colors";
import { useLanguage } from "@/lib/language-context";
import { MaterialIcons } from "@expo/vector-icons";

export default function SettingsScreen() {
  const colorScheme = useColorScheme();
  const colors = useColors();
  const { t, language, setLanguage } = useLanguage();
  const [darkMode, setDarkMode] = useState(colorScheme === "dark");
  const [notifications, setNotifications] = useState(true);
  const [autoBackup, setAutoBackup] = useState(true);
  const [highQuality, setHighQuality] = useState(true);

  const settingsSections = [
    {
      title: t.settings.display,
      items: [
        {
          label: t.settings.darkMode,
          value: darkMode,
          onChange: setDarkMode,
          icon: "dark-mode",
        },
      ],
    },
    {
      title: t.settings.notifications,
      items: [
        {
          label: t.settings.enableNotifications,
          value: notifications,
          onChange: setNotifications,
          icon: "notifications",
        },
      ],
    },
    {
      title: t.settings.recording,
      items: [
        {
          label: t.settings.autoBackup,
          value: autoBackup,
          onChange: setAutoBackup,
          icon: "backup",
        },
        {
          label: t.settings.highQualityDefault,
          value: highQuality,
          onChange: setHighQuality,
          icon: "hd",
        },
      ],
    },
  ];

  return (
    <ScreenContainer className="p-4">
      <ScrollView contentContainerStyle={{ flexGrow: 1 }}>
        <View className="gap-6">
          {/* Header */}
          <View className="gap-2">
            <AnimatedText className="text-3xl font-bold text-foreground">
              {t.settings.title}
            </AnimatedText>
            <AnimatedText className="text-base text-muted">
              {t.settings.subtitle}
            </AnimatedText>
          </View>

          {/* Language Selection */}
          <View className="bg-surface rounded-2xl border border-border overflow-hidden">
            <View className="p-4 border-b border-border">
              <Text className="text-lg font-semibold text-foreground">{t.settings.language}</Text>
            </View>
               <View className="gap-2">
              {(["en", "ar", "fr"] as const).map((lang) => (
                <Pressable
                  key={lang}
                  onPress={() => setLanguage(lang)}
                  className={`py-3 px-4 rounded-lg border flex-row items-center gap-3 ${
                    language === lang
                      ? "bg-primary border-primary"
                      : "bg-background border-border"
                  }`}
                >
                  <View
                    className={`w-4 h-4 rounded-full border-2 ${
                      language === lang
                        ? "bg-background border-background"
                        : "border-muted"
                    }`}
                  />
                  <Text
                    className={`text-sm font-semibold ${
                      language === lang ? "text-background" : "text-foreground"
                    }`}
                  >
                    {lang === "en"
                      ? t.settings.english
                      : lang === "ar"
                        ? t.settings.arabic
                        : t.settings.french}
                  </Text>
                </Pressable>
              ))}
            </View>
          </View>

          {/* Settings Sections */}
          {settingsSections.map((section, sectionIndex) => (
            <View key={sectionIndex} className="gap-3">
              <Text className="text-lg font-semibold text-foreground">{section.title}</Text>
              <View className="bg-surface rounded-2xl border border-border overflow-hidden">
                {section.items.map((item, itemIndex) => (
                  <View
                    key={itemIndex}
                    className={`flex-row items-center justify-between p-4 ${
                      itemIndex < section.items.length - 1 ? "border-b border-border" : ""
                    }`}
                  >
                    <View className="flex-row items-center gap-3 flex-1">
                      <MaterialIcons name={item.icon as any} size={24} color={colors.primary} />
                      <Text className="text-base text-foreground">{item.label}</Text>
                    </View>
                    <Switch value={item.value} onValueChange={item.onChange} />
                  </View>
                ))}
              </View>
            </View>
          ))}

          {/* Storage Info */}
          <View className="bg-surface rounded-2xl p-6 border border-border gap-4">
            <Text className="text-lg font-semibold text-foreground">{t.settings.storage}</Text>
            <View className="gap-3">
              <View className="flex-row items-center justify-between">
                <Text className="text-sm text-muted">{t.settings.usedSpace}</Text>
                <Text className="text-sm font-semibold text-foreground">0 MB</Text>
              </View>
              <View className="bg-background rounded-full h-2 overflow-hidden">
                <View className="bg-primary h-full" style={{ width: "0%" }} />
              </View>
              <View className="flex-row items-center justify-between">
                <Text className="text-sm text-muted">{t.settings.available}</Text>
                <Text className="text-sm font-semibold text-foreground">{t.settings.available}</Text>
              </View>
            </View>
          </View>

          {/* App Info */}
          <View className="bg-surface rounded-2xl p-6 border border-border gap-4">
            <Text className="text-lg font-semibold text-foreground">{t.settings.about}</Text>
            <View className="gap-3">
              <View className="flex-row items-center justify-between">
                <Text className="text-sm text-muted">{t.settings.appName}</Text>
                <Text className="text-sm font-semibold text-foreground">Knoux Nexar Pro</Text>
              </View>
              <View className="flex-row items-center justify-between">
                <Text className="text-sm text-muted">{t.settings.version}</Text>
                <Text className="text-sm font-semibold text-foreground">1.0.0</Text>
              </View>
              <View className="flex-row items-center justify-between">
                <Text className="text-sm text-muted">{t.settings.developer}</Text>
                <Text className="text-sm font-semibold text-foreground">{t.developer.name}</Text>
              </View>
            </View>
          </View>

          {/* Action Buttons */}
          <View className="gap-2">
            <Pressable className="bg-surface border border-border py-3 px-6 rounded-full active:opacity-70">
              <Text className="text-center text-base font-semibold text-foreground">
                {t.settings.clearCache}
              </Text>
            </Pressable>

            <Pressable className="bg-surface border border-border py-3 px-6 rounded-full active:opacity-70">
              <Text className="text-center text-base font-semibold text-foreground">
                {t.settings.resetSettings}
              </Text>
            </Pressable>
          </View>

          {/* Footer */}
          <View className="items-center gap-2 py-4">
            <Text className="text-xs text-muted">Made with</Text>
            <Text className="text-xs text-muted">by Knoux Development</Text>
          </View>
        </View>
      </ScrollView>
    </ScreenContainer>
  );
}
