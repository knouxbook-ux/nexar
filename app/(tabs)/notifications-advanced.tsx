import { ScrollView, Text, View, Pressable, Switch, ActivityIndicator } from "react-native";
import { ScreenContainer } from "@/components/screen-container";
import { useLanguage } from "@/lib/language-context";
import { useState, useEffect } from "react";
import { AdvancedNotificationsService } from "@/lib/services/advanced-notifications-service";

export default function AdvancedNotificationsScreen() {
  const { t, language } = useLanguage();
  const [preferences, setPreferences] = useState<any>(null);
  const [isLoading, setIsLoading] = useState(true);
  const [stats, setStats] = useState<any>(null);

  useEffect(() => {
    loadPreferences();
  }, []);

  const loadPreferences = async () => {
    setIsLoading(true);
    try {
      AdvancedNotificationsService.initializeUserPreferences("user_123", "premium");
      const prefs = AdvancedNotificationsService.getUserPreferences("user_123");
      const notifStats = AdvancedNotificationsService.getNotificationStats("user_123");
      setPreferences(prefs);
      setStats(notifStats);
    } catch (error) {
      console.error("Load preferences error:", error);
    } finally {
      setIsLoading(false);
    }
  };

  const handleToggleNotifications = (key: string) => {
    if (!preferences) return;
    const updated = { ...preferences };
    if (key === "enableNotifications") {
      updated.enableNotifications = !updated.enableNotifications;
    } else if (key === "enableSound") {
      updated.enableSoundNotifications = !updated.enableSoundNotifications;
    } else if (key === "enableVibration") {
      updated.enableVibration = !updated.enableVibration;
    } else {
      updated.notificationTypes[key] = !updated.notificationTypes[key];
    }
    setPreferences(updated);
    AdvancedNotificationsService.updateUserPreferences("user_123", updated);
  };

  if (isLoading) {
    return (
      <ScreenContainer className="flex-1 items-center justify-center">
        <ActivityIndicator size="large" color="#0a7ea4" />
      </ScreenContainer>
    );
  }

  if (!preferences) {
    return (
      <ScreenContainer className="flex-1 items-center justify-center">
        <Text className="text-foreground">Failed to load preferences</Text>
      </ScreenContainer>
    );
  }

  return (
    <ScreenContainer className={`flex-1 ${language === "ar" ? "flex-row-reverse" : ""}`}>
      <ScrollView contentContainerStyle={{ flexGrow: 1 }} className="p-4">
        <View className="gap-6">
          {/* Header */}
          <View className="gap-2">
            <Text className="text-3xl font-bold text-foreground">
              Notification Settings
            </Text>
            <Text className="text-sm text-muted">
              Customize how you receive notifications
            </Text>
          </View>

          {/* Stats */}
          {stats && (
            <View className="bg-surface rounded-2xl p-4 border border-border gap-3">
              <Text className="text-lg font-semibold text-foreground">
                Notification Stats
              </Text>
              <View className="flex-row gap-3">
                <View className="flex-1 bg-primary/10 rounded-lg p-3">
                  <Text className="text-xs text-primary font-semibold">Total Sent</Text>
                  <Text className="text-2xl font-bold text-primary">{stats.totalSent}</Text>
                </View>
                <View className="flex-1 bg-success/10 rounded-lg p-3">
                  <Text className="text-xs text-success font-semibold">Opened</Text>
                  <Text className="text-2xl font-bold text-success">{stats.totalOpened}</Text>
                </View>
                <View className="flex-1 bg-warning/10 rounded-lg p-3">
                  <Text className="text-xs text-warning font-semibold">Open Rate</Text>
                  <Text className="text-2xl font-bold text-warning">
                    {stats.openRate.toFixed(0)}%
                  </Text>
                </View>
              </View>
            </View>
          )}

          {/* Main Settings */}
          <View className="bg-surface rounded-2xl p-4 border border-border gap-4">
            <Text className="text-lg font-semibold text-foreground mb-2">
              Main Settings
            </Text>

            {/* Enable Notifications */}
            <View className="flex-row items-center justify-between py-3 border-b border-border">
              <View className="flex-1">
                <Text className="text-base font-semibold text-foreground">
                  Enable Notifications
                </Text>
                <Text className="text-sm text-muted">
                  Receive all notifications
                </Text>
              </View>
              <Switch
                value={preferences.enableNotifications}
                onValueChange={() => handleToggleNotifications("enableNotifications")}
              />
            </View>

            {/* Sound */}
            <View className="flex-row items-center justify-between py-3 border-b border-border">
              <View className="flex-1">
                <Text className="text-base font-semibold text-foreground">
                  Sound
                </Text>
                <Text className="text-sm text-muted">
                  Play sound for notifications
                </Text>
              </View>
              <Switch
                value={preferences.enableSoundNotifications}
                onValueChange={() => handleToggleNotifications("enableSound")}
              />
            </View>

            {/* Vibration */}
            <View className="flex-row items-center justify-between py-3">
              <View className="flex-1">
                <Text className="text-base font-semibold text-foreground">
                  Vibration
                </Text>
                <Text className="text-sm text-muted">
                  Vibrate on notifications
                </Text>
              </View>
              <Switch
                value={preferences.enableVibration}
                onValueChange={() => handleToggleNotifications("enableVibration")}
              />
            </View>
          </View>

          {/* Quiet Hours */}
          <View className="bg-surface rounded-2xl p-4 border border-border gap-3">
            <Text className="text-lg font-semibold text-foreground mb-2">
              Quiet Hours
            </Text>
            <Text className="text-sm text-muted">
              No notifications between {preferences.quietHoursStart}:00 and{" "}
              {preferences.quietHoursEnd}:00
            </Text>
            <View className="flex-row gap-2">
              <Pressable className="flex-1 bg-primary/10 rounded-lg p-3 items-center">
                <Text className="text-sm font-semibold text-primary">
                  From {preferences.quietHoursStart}:00
                </Text>
              </Pressable>
              <Pressable className="flex-1 bg-primary/10 rounded-lg p-3 items-center">
                <Text className="text-sm font-semibold text-primary">
                  To {preferences.quietHoursEnd}:00
                </Text>
              </Pressable>
            </View>
          </View>

          {/* Notification Types */}
          <View className="bg-surface rounded-2xl p-4 border border-border gap-4">
            <Text className="text-lg font-semibold text-foreground mb-2">
              Notification Types
            </Text>

            {Object.entries(preferences.notificationTypes).map(([type, enabled]) => (
              <View
                key={type}
                className="flex-row items-center justify-between py-3 border-b border-border last:border-b-0"
              >
                <View className="flex-1">
                  <Text className="text-base font-semibold text-foreground capitalize">
                    {type.replace(/_/g, " ")}
                  </Text>
                </View>
                <Switch
                  value={enabled as boolean}
                  onValueChange={() => handleToggleNotifications(type)}
                />
              </View>
            ))}
          </View>

          {/* Smart Suggestions */}
          <View className="bg-primary/10 rounded-2xl p-4 border border-primary gap-3">
            <Text className="text-lg font-semibold text-primary mb-2">
              💡 Smart Suggestions
            </Text>
            <Text className="text-sm text-primary">
              Based on your subscription tier and usage patterns, we recommend enabling
              promotional notifications to stay updated on new features and exclusive offers.
            </Text>
            <Pressable className="bg-primary rounded-lg p-3 items-center active:opacity-70">
              <Text className="text-base font-semibold text-background">
                Enable Suggestions
              </Text>
            </Pressable>
          </View>
        </View>
      </ScrollView>
    </ScreenContainer>
  );
}
