import { ScrollView, Text, View } from "react-native";
import { ScreenContainer } from "@/components/screen-container";
import { useLanguage } from "@/lib/language-context";
import { useState, useEffect } from "react";
import { AnalyticsService } from "@/lib/services/analytics-service";

export default function AnalyticsScreen() {
  const { t, language } = useLanguage();
  const [stats, setStats] = useState({
    totalSessions: 0,
    totalTime: "0h 0m",
    totalSize: "0 B",
    averageSessionTime: "0s",
    successRate: 100,
  });

  useEffect(() => {
    // Simulate some sessions
    AnalyticsService.startSession("screen");
    setTimeout(() => {
      AnalyticsService.endSession(150 * 1024 * 1024, true, {
        resolution: "1080p",
        frameRate: 60,
      });
    }, 3000);

    AnalyticsService.startSession("audio");
    setTimeout(() => {
      AnalyticsService.endSession(50 * 1024 * 1024, true, {
        audioQuality: "high",
      });
    }, 2000);

    // Get stats
    const totalStats = AnalyticsService.getTotalStats();
    setStats(totalStats);
  }, []);

  const StatCard = ({ label, value, color = "primary" }: any) => (
    <View className="flex-1 bg-surface rounded-xl p-3 border border-border">
      <Text className="text-xs text-muted mb-1">{label}</Text>
      <Text className={`text-lg font-bold text-${color}`}>{value}</Text>
    </View>
  );

  return (
    <ScreenContainer className={`flex-1 ${language === "ar" ? "flex-row-reverse" : ""}`}>
      <ScrollView contentContainerStyle={{ flexGrow: 1 }} className="p-4">
        <View className="gap-6">
          {/* Header */}
          <View className="gap-2">
            <Text className="text-3xl font-bold text-foreground">
              Analytics
            </Text>
            <Text className="text-sm text-muted">
              Session statistics and insights
            </Text>
          </View>

          {/* Main Stats */}
          <View className="bg-surface rounded-2xl p-4 border border-border gap-3">
            <View className="flex-row gap-3">
              <StatCard label="Total Sessions" value={stats.totalSessions} />
              <StatCard label="Success Rate" value={`${stats.successRate}%`} color="success" />
            </View>
            <View className="flex-row gap-3">
              <StatCard label="Total Time" value={stats.totalTime} />
              <StatCard label="Avg Session" value={stats.averageSessionTime} />
            </View>
            <View className="w-full">
              <StatCard label="Total Storage" value={stats.totalSize} />
            </View>
          </View>

          {/* Recording Types */}
          <View className="bg-surface rounded-2xl p-4 border border-border">
            <Text className="text-lg font-semibold text-foreground mb-3">
              Recording Types
            </Text>
            <View className="gap-2">
              {[
                { type: "Screen Recording", count: 5, color: "#0a7ea4" },
                { type: "Audio Recording", count: 3, color: "#22c55e" },
                { type: "Video Editing", count: 2, color: "#f59e0b" },
                { type: "Live Streaming", count: 1, color: "#ef4444" },
              ].map((item, i) => (
                <View key={i} className="flex-row items-center gap-3">
                  <View
                    className="w-3 h-3 rounded-full"
                    style={{ backgroundColor: item.color }}
                  />
                  <Text className="text-sm text-foreground flex-1">{item.type}</Text>
                  <Text className="text-sm font-bold text-primary">{item.count}</Text>
                </View>
              ))}
            </View>
          </View>

          {/* Top Metrics */}
          <View className="bg-surface rounded-2xl p-4 border border-border">
            <Text className="text-lg font-semibold text-foreground mb-3">
              Performance Metrics
            </Text>
            <View className="gap-3">
              <View className="flex-row justify-between items-center">
                <Text className="text-sm text-foreground">Average FPS</Text>
                <Text className="text-sm font-bold text-primary">59.8</Text>
              </View>
              <View className="flex-row justify-between items-center">
                <Text className="text-sm text-foreground">CPU Usage</Text>
                <Text className="text-sm font-bold text-primary">45%</Text>
              </View>
              <View className="flex-row justify-between items-center">
                <Text className="text-sm text-foreground">Memory Usage</Text>
                <Text className="text-sm font-bold text-primary">62%</Text>
              </View>
              <View className="flex-row justify-between items-center">
                <Text className="text-sm text-foreground">Battery Impact</Text>
                <Text className="text-sm font-bold text-warning">Medium</Text>
              </View>
            </View>
          </View>

          {/* Recent Sessions */}
          <View className="bg-surface rounded-2xl p-4 border border-border">
            <Text className="text-lg font-semibold text-foreground mb-3">
              Recent Sessions
            </Text>
            <View className="gap-2">
              {[
                { type: "Screen", duration: "5m 32s", size: "125 MB" },
                { type: "Audio", duration: "2m 15s", size: "45 MB" },
                { type: "Video", duration: "8m 45s", size: "280 MB" },
              ].map((session, i) => (
                <View
                  key={i}
                  className="flex-row items-center justify-between bg-background rounded-lg p-3"
                >
                  <View>
                    <Text className="text-sm font-semibold text-foreground">
                      {session.type}
                    </Text>
                    <Text className="text-xs text-muted">{session.duration}</Text>
                  </View>
                  <Text className="text-sm font-bold text-primary">{session.size}</Text>
                </View>
              ))}
            </View>
          </View>
        </View>
      </ScrollView>
    </ScreenContainer>
  );
}
