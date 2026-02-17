/**
 * Creator Dashboard - Advanced User Control Panel
 * لوحة تحكم المبدعين المتقدمة
 */

import React, { useState } from "react";
import { View, ScrollView, Text, StyleSheet, TouchableOpacity, FlatList, Dimensions } from "react-native";
import { useLanguage } from "@/lib/language-context";
import { useColors } from "@/hooks/use-colors";
import { MaterialIcons } from "@expo/vector-icons";

interface CreatorStats {
  totalViews: number;
  totalLikes: number;
  totalShares: number;
  totalComments: number;
  averageEngagement: number;
  followerCount: number;
  totalVideos: number;
  totalHours: number;
}

interface VideoPerformance {
  id: string;
  title: string;
  views: number;
  likes: number;
  shares: number;
  duration: string;
  uploadDate: string;
  platform: "youtube" | "tiktok" | "instagram";
}

interface CreatorPlan {
  id: string;
  name: string;
  price: number;
  features: string[];
  isActive: boolean;
}

const mockStats: CreatorStats = {
  totalViews: 1250000,
  totalLikes: 45320,
  totalShares: 12450,
  totalComments: 8920,
  averageEngagement: 4.2,
  followerCount: 125000,
  totalVideos: 342,
  totalHours: 1250,
};

const mockVideos: VideoPerformance[] = [
  {
    id: "1",
    title: "أفضل نصائح تحرير الفيديو",
    views: 125000,
    likes: 4500,
    shares: 1200,
    duration: "12:34",
    uploadDate: "2025-02-15",
    platform: "youtube",
  },
  {
    id: "2",
    title: "تحدي الماكياج في 60 ثانية",
    views: 89000,
    likes: 5200,
    shares: 2100,
    duration: "1:00",
    uploadDate: "2025-02-14",
    platform: "tiktok",
  },
  {
    id: "3",
    title: "خلف الكواليس - استوديو تصوير",
    views: 156000,
    likes: 8900,
    shares: 3400,
    duration: "8:45",
    uploadDate: "2025-02-13",
    platform: "instagram",
  },
];

const plans: CreatorPlan[] = [
  {
    id: "free",
    name: "مجاني",
    price: 0,
    features: ["تسجيل أساسي", "تحرير بسيط", "علامة مائية"],
    isActive: true,
  },
  {
    id: "pro",
    name: "Pro",
    price: 9.99,
    features: ["تسجيل 4K", "أدوات تحرير متقدمة", "بدون علامة مائية", "AI محسنات"],
    isActive: false,
  },
  {
    id: "studio",
    name: "Studio",
    price: 19.99,
    features: ["كل ميزات Pro", "مزامنة سحابية", "تعاون جماعي", "دعم الأولوية"],
    isActive: false,
  },
];

export default function CreatorDashboard() {
  const { t } = useLanguage();
  const colors = useColors();
  const textSecondary = colors.muted;
  const cardBg = colors.background;
  
  const [selectedTab, setSelectedTab] = useState<"overview" | "videos" | "plans" | "analytics">("overview");
  const [selectedVideo, setSelectedVideo] = useState<VideoPerformance | null>(null);

  const formatNumber = (num: number) => {
    if (num >= 1000000) return (num / 1000000).toFixed(1) + "M";
    if (num >= 1000) return (num / 1000).toFixed(1) + "K";
    return num.toString();
  };

  const renderStatCard = (icon: string, label: string, value: number | string, color: string) => (
    <View style={[styles.statCard, { backgroundColor: cardBg, borderColor: colors.border }]}>
      <View style={[styles.statIcon, { backgroundColor: color + "20" }]}>
        <MaterialIcons name={icon as any} size={24} color={color} />
      </View>
      <Text style={[styles.statLabel, { color: textSecondary }]}>{label}</Text>
      <Text style={[styles.statValue, { color: colors.text }]}>
        {typeof value === "number" ? formatNumber(value) : value}
      </Text>
    </View>
  );

  const renderVideoCard = ({ item }: { item: VideoPerformance }) => (
    <TouchableOpacity
      style={[styles.videoCard, { backgroundColor: cardBg, borderColor: colors.border }]}
      onPress={() => setSelectedVideo(item)}
    >
      <View style={styles.videoHeader}>
        <View style={styles.videoInfo}>
          <Text style={[styles.videoTitle, { color: colors.text }]} numberOfLines={2}>
            {item.title}
          </Text>
          <View style={styles.videoMeta}>
            <MaterialIcons name="calendar-today" size={12} color={textSecondary} />
            <Text style={[styles.videoMetaText, { color: textSecondary }]}>{item.uploadDate}</Text>
            <MaterialIcons name="schedule" size={12} color={textSecondary} />
            <Text style={[styles.videoMetaText, { color: textSecondary }]}>{item.duration}</Text>
          </View>
        </View>
        <View
          style={[
            styles.platformBadge,
            {
              backgroundColor:
                item.platform === "youtube"
                  ? "#FF0000"
                  : item.platform === "tiktok"
                  ? "#000000"
                  : "#E1306C",
            },
          ]}
        >
          <Text style={styles.platformText}>{item.platform.toUpperCase()}</Text>
        </View>
      </View>

      <View style={styles.videoStats}>
        <View style={styles.statItem}>
          <MaterialIcons name="visibility" size={14} color="#4A90E2" />
          <Text style={[styles.statText, { color: colors.text }]}>{formatNumber(item.views)}</Text>
        </View>
        <View style={styles.statItem}>
          <MaterialIcons name="favorite" size={14} color="#FF6B6B" />
          <Text style={[styles.statText, { color: colors.text }]}>{formatNumber(item.likes)}</Text>
        </View>
        <View style={styles.statItem}>
          <MaterialIcons name="share" size={14} color="#4CAF50" />
          <Text style={[styles.statText, { color: colors.text }]}>{formatNumber(item.shares)}</Text>
        </View>
      </View>
    </TouchableOpacity>
  );

  const renderPlanCard = ({ item }: { item: CreatorPlan }) => (
    <TouchableOpacity
      style={[
        styles.planCard,
        {
          backgroundColor: item.isActive ? colors.primary : cardBg,
          borderColor: item.isActive ? colors.primary : colors.border,
        },
      ]}
    >
      <View style={styles.planHeader}>
        <Text
          style={[
            styles.planName,
            { color: item.isActive ? colors.background : colors.text },
          ]}
        >
          {item.name}
        </Text>
        {item.isActive && (
          <View style={styles.activeBadge}>
            <MaterialIcons name="check-circle" size={16} color={colors.background} />
          </View>
        )}
      </View>

      <Text
        style={[
          styles.planPrice,
          { color: item.isActive ? colors.background : colors.text },
        ]}
      >
        ${item.price}
        <Text style={styles.planPeriod}>/شهر</Text>
      </Text>

      <View style={styles.featuresList}>
        {item.features.map((feature, index) => (
          <View key={index} style={styles.featureItem}>
            <MaterialIcons
              name="check"
              size={14}
              color={item.isActive ? colors.background : colors.primary}
            />
            <Text
              style={[
                styles.featureText,
                { color: item.isActive ? colors.background : textSecondary },
              ]}
            >
              {feature}
            </Text>
          </View>
        ))}
      </View>

      {!item.isActive && (
        <TouchableOpacity
          style={[styles.upgradeButton, { backgroundColor: colors.primary }]}
        >
          <Text style={[styles.upgradeButtonText, { color: colors.background }]}>
            الترقية الآن
          </Text>
        </TouchableOpacity>
      )}
    </TouchableOpacity>
  );

  return (
    <ScrollView style={[styles.container, { backgroundColor: colors.background }]}>
      {/* Header */}
      <View style={styles.header}>
        <View style={styles.headerContent}>
          <View style={[styles.avatar, { backgroundColor: colors.primary }]}>
            <MaterialIcons name="person" size={40} color={colors.background} />
          </View>
          <View style={styles.headerText}>
            <Text style={[styles.headerName, { color: colors.text }]}>أحمد محمد</Text>
            <Text style={[styles.headerSubtitle, { color: textSecondary }]}>
              مبدع محتوى متحقق ✓
            </Text>
          </View>
        </View>
        <TouchableOpacity style={[styles.settingsButton, { backgroundColor: colors.primary }]}>
          <MaterialIcons name="settings" size={20} color={colors.background} />
        </TouchableOpacity>
      </View>

      {/* Tabs */}
      <View style={styles.tabsContainer}>
        {(["overview", "videos", "plans", "analytics"] as const).map((tab) => (
          <TouchableOpacity
            key={tab}
            style={[
              styles.tab,
              {
                borderBottomColor:
                  selectedTab === tab ? colors.primary : "transparent",
                borderBottomWidth: selectedTab === tab ? 2 : 0,
              },
            ]}
            onPress={() => setSelectedTab(tab)}
          >
            <Text
              style={[
                styles.tabText,
                {
                  color: selectedTab === tab ? colors.primary : textSecondary,
                  fontWeight: selectedTab === tab ? "bold" : "normal",
                },
              ]}
            >
              {tab === "overview"
                ? "نظرة عامة"
                : tab === "videos"
                ? "الفيديوهات"
                : tab === "plans"
                ? "الخطط"
                : "التحليلات"}
            </Text>
          </TouchableOpacity>
        ))}
      </View>

      {/* Content */}
      {selectedTab === "overview" && (
        <View style={styles.content}>
          {/* Main Stats */}
          <View style={styles.statsGrid}>
            {renderStatCard("visibility", "المشاهدات", mockStats.totalViews, "#4A90E2")}
            {renderStatCard("favorite", "الإعجابات", mockStats.totalLikes, "#FF6B6B")}
            {renderStatCard("share", "المشاركات", mockStats.totalShares, "#4CAF50")}
            {renderStatCard("comment", "التعليقات", mockStats.totalComments, "#FFB800")}
          </View>

          {/* Engagement Rate */}
          <View style={[styles.engagementCard, { backgroundColor: cardBg, borderColor: colors.border }]}>
            <View style={styles.engagementHeader}>
              <Text style={[styles.engagementTitle, { color: colors.text }]}>معدل التفاعل</Text>
              <View style={[styles.engagementBadge, { backgroundColor: colors.primary }]}>
                <Text style={[styles.engagementValue, { color: colors.background }]}>
                  {mockStats.averageEngagement}%
                </Text>
              </View>
            </View>
            <View style={styles.progressBar}>
              <View
                style={[
                  styles.progressFill,
                  { width: `${mockStats.averageEngagement * 10}%`, backgroundColor: colors.primary },
                ]}
              />
            </View>
            <Text style={[styles.engagementDesc, { color: textSecondary }]}>
              أعلى من المتوسط العام بـ 2.1%
            </Text>
          </View>

          {/* Quick Actions */}
          <View style={styles.quickActions}>
            <TouchableOpacity style={[styles.actionButton, { backgroundColor: colors.primary }]}>
              <MaterialIcons name="videocam" size={20} color={colors.background} />
              <Text style={[styles.actionText, { color: colors.background }]}>تسجيل جديد</Text>
            </TouchableOpacity>
            <TouchableOpacity style={[styles.actionButton, { backgroundColor: colors.primary }]}>
              <MaterialIcons name="upload" size={20} color={colors.background} />
              <Text style={[styles.actionText, { color: colors.background }]}>نشر</Text>
            </TouchableOpacity>
            <TouchableOpacity style={[styles.actionButton, { backgroundColor: colors.primary }]}>
              <MaterialIcons name="analytics" size={20} color={colors.background} />
              <Text style={[styles.actionText, { color: colors.background }]}>تحليلات</Text>
            </TouchableOpacity>
          </View>
        </View>
      )}

      {selectedTab === "videos" && (
        <View style={styles.content}>
          <FlatList
            data={mockVideos}
            renderItem={renderVideoCard}
            keyExtractor={(item) => item.id}
            scrollEnabled={false}
            contentContainerStyle={styles.videosList}
          />

          {selectedVideo && (
            <View style={[styles.videoDetailsPanel, { backgroundColor: cardBg }]}>
              <TouchableOpacity
                style={styles.closeButton}
                onPress={() => setSelectedVideo(null)}
              >
                <MaterialIcons name="close" size={24} color={colors.text} />
              </TouchableOpacity>

              <Text style={[styles.videoDetailsTitle, { color: colors.text }]}>
                {selectedVideo.title}
              </Text>

              <View style={styles.detailsGrid}>
                <View style={styles.detailItem}>
                  <MaterialIcons name="visibility" size={20} color="#4A90E2" />
                  <Text style={[styles.detailLabel, { color: textSecondary }]}>المشاهدات</Text>
                  <Text style={[styles.detailValue, { color: colors.text }]}>
                    {formatNumber(selectedVideo.views)}
                  </Text>
                </View>
                <View style={styles.detailItem}>
                  <MaterialIcons name="favorite" size={20} color="#FF6B6B" />
                  <Text style={[styles.detailLabel, { color: textSecondary }]}>الإعجابات</Text>
                  <Text style={[styles.detailValue, { color: colors.text }]}>
                    {formatNumber(selectedVideo.likes)}
                  </Text>
                </View>
                <View style={styles.detailItem}>
                  <MaterialIcons name="share" size={20} color="#4CAF50" />
                  <Text style={[styles.detailLabel, { color: textSecondary }]}>المشاركات</Text>
                  <Text style={[styles.detailValue, { color: colors.text }]}>
                    {formatNumber(selectedVideo.shares)}
                  </Text>
                </View>
              </View>
            </View>
          )}
        </View>
      )}

      {selectedTab === "plans" && (
        <View style={styles.content}>
          <FlatList
            data={plans}
            renderItem={renderPlanCard}
            keyExtractor={(item) => item.id}
            scrollEnabled={false}
            contentContainerStyle={styles.plansList}
          />
        </View>
      )}

      {selectedTab === "analytics" && (
        <View style={styles.content}>
          <View style={[styles.analyticsCard, { backgroundColor: cardBg, borderColor: colors.border }]}>
            <Text style={[styles.analyticsTitle, { color: colors.text }]}>إحصائيات شاملة</Text>

            <View style={styles.analyticItem}>
              <Text style={[styles.analyticLabel, { color: textSecondary }]}>إجمالي الفيديوهات</Text>
              <Text style={[styles.analyticValue, { color: colors.text }]}>
                {mockStats.totalVideos}
              </Text>
            </View>

            <View style={styles.analyticItem}>
              <Text style={[styles.analyticLabel, { color: textSecondary }]}>إجمالي الساعات</Text>
              <Text style={[styles.analyticValue, { color: colors.text }]}>
                {mockStats.totalHours} ساعة
              </Text>
            </View>

            <View style={styles.analyticItem}>
              <Text style={[styles.analyticLabel, { color: textSecondary }]}>المتابعون</Text>
              <Text style={[styles.analyticValue, { color: colors.text }]}>
                {formatNumber(mockStats.followerCount)}
              </Text>
            </View>

            <View style={styles.analyticItem}>
              <Text style={[styles.analyticLabel, { color: textSecondary }]}>متوسط المشاهدات</Text>
              <Text style={[styles.analyticValue, { color: colors.text }]}>
                {formatNumber(Math.round(mockStats.totalViews / mockStats.totalVideos))}
              </Text>
            </View>
          </View>
        </View>
      )}
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  header: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    padding: 16,
    borderBottomWidth: 1,
    borderBottomColor: "rgba(0,0,0,0.1)",
  },
  headerContent: {
    flexDirection: "row",
    alignItems: "center",
    flex: 1,
  },
  avatar: {
    width: 50,
    height: 50,
    borderRadius: 25,
    justifyContent: "center",
    alignItems: "center",
    marginRight: 12,
  },
  headerText: {
    flex: 1,
  },
  headerName: {
    fontSize: 16,
    fontWeight: "bold",
    marginBottom: 4,
  },
  headerSubtitle: {
    fontSize: 12,
  },
  settingsButton: {
    width: 40,
    height: 40,
    borderRadius: 8,
    justifyContent: "center",
    alignItems: "center",
  },
  tabsContainer: {
    flexDirection: "row",
    borderBottomWidth: 1,
    borderBottomColor: "rgba(0,0,0,0.1)",
  },
  tab: {
    flex: 1,
    paddingVertical: 12,
    alignItems: "center",
  },
  tabText: {
    fontSize: 12,
    fontWeight: "600",
  },
  content: {
    padding: 16,
    paddingBottom: 32,
  },
  statsGrid: {
    flexDirection: "row",
    flexWrap: "wrap",
    gap: 12,
    marginBottom: 20,
  },
  statCard: {
    width: "48%",
    borderRadius: 12,
    padding: 12,
    borderWidth: 1,
    alignItems: "center",
    gap: 8,
  },
  statIcon: {
    width: 40,
    height: 40,
    borderRadius: 8,
    justifyContent: "center",
    alignItems: "center",
  },
  statLabel: {
    fontSize: 11,
    fontWeight: "600",
  },
  statValue: {
    fontSize: 16,
    fontWeight: "bold",
  },
  engagementCard: {
    borderRadius: 12,
    padding: 16,
    borderWidth: 1,
    marginBottom: 20,
  },
  engagementHeader: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    marginBottom: 12,
  },
  engagementTitle: {
    fontSize: 14,
    fontWeight: "bold",
  },
  engagementBadge: {
    paddingHorizontal: 12,
    paddingVertical: 6,
    borderRadius: 8,
  },
  engagementValue: {
    fontSize: 14,
    fontWeight: "bold",
  },
  progressBar: {
    height: 8,
    backgroundColor: "rgba(0,0,0,0.1)",
    borderRadius: 4,
    overflow: "hidden",
    marginBottom: 8,
  },
  progressFill: {
    height: "100%",
    borderRadius: 4,
  },
  engagementDesc: {
    fontSize: 12,
  },
  quickActions: {
    flexDirection: "row",
    gap: 12,
  },
  actionButton: {
    flex: 1,
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "center",
    paddingVertical: 12,
    borderRadius: 8,
    gap: 8,
  },
  actionText: {
    fontSize: 12,
    fontWeight: "600",
  },
  videosList: {
    gap: 12,
  },
  videoCard: {
    borderRadius: 12,
    padding: 12,
    borderWidth: 1,
  },
  videoHeader: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "flex-start",
    marginBottom: 12,
  },
  videoInfo: {
    flex: 1,
  },
  videoTitle: {
    fontSize: 14,
    fontWeight: "bold",
    marginBottom: 8,
  },
  videoMeta: {
    flexDirection: "row",
    alignItems: "center",
    gap: 4,
  },
  videoMetaText: {
    fontSize: 11,
    marginRight: 8,
  },
  platformBadge: {
    paddingHorizontal: 10,
    paddingVertical: 4,
    borderRadius: 4,
  },
  platformText: {
    color: "white",
    fontSize: 10,
    fontWeight: "bold",
  },
  videoStats: {
    flexDirection: "row",
    gap: 12,
  },
  statItem: {
    flexDirection: "row",
    alignItems: "center",
    gap: 4,
  },
  statText: {
    fontSize: 12,
    fontWeight: "600",
  },
  videoDetailsPanel: {
    borderRadius: 12,
    padding: 16,
    marginTop: 16,
    position: "relative",
  },
  closeButton: {
    position: "absolute",
    top: 12,
    right: 12,
    padding: 8,
  },
  videoDetailsTitle: {
    fontSize: 16,
    fontWeight: "bold",
    marginBottom: 16,
    marginTop: 8,
  },
  detailsGrid: {
    flexDirection: "row",
    justifyContent: "space-around",
  },
  detailItem: {
    alignItems: "center",
    gap: 8,
  },
  detailLabel: {
    fontSize: 12,
  },
  detailValue: {
    fontSize: 14,
    fontWeight: "bold",
  },
  plansList: {
    gap: 16,
  },
  planCard: {
    borderRadius: 12,
    padding: 16,
    borderWidth: 1,
  },
  planHeader: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    marginBottom: 12,
  },
  planName: {
    fontSize: 16,
    fontWeight: "bold",
  },
  activeBadge: {
    padding: 4,
  },
  planPrice: {
    fontSize: 18,
    fontWeight: "bold",
    marginBottom: 12,
  },
  planPeriod: {
    fontSize: 12,
    fontWeight: "normal",
  },
  featuresList: {
    gap: 8,
    marginBottom: 16,
  },
  featureItem: {
    flexDirection: "row",
    alignItems: "center",
    gap: 8,
  },
  featureText: {
    fontSize: 12,
  },
  upgradeButton: {
    paddingVertical: 12,
    borderRadius: 8,
    alignItems: "center",
  },
  upgradeButtonText: {
    fontSize: 14,
    fontWeight: "bold",
  },
  analyticsCard: {
    borderRadius: 12,
    padding: 16,
    borderWidth: 1,
  },
  analyticsTitle: {
    fontSize: 16,
    fontWeight: "bold",
    marginBottom: 16,
  },
  analyticItem: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    paddingVertical: 12,
    borderBottomWidth: 1,
    borderBottomColor: "rgba(0,0,0,0.1)",
  },
  analyticLabel: {
    fontSize: 14,
  },
  analyticValue: {
    fontSize: 14,
    fontWeight: "bold",
  },
});
