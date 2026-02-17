/**
 * Advanced Video Editing Screen
 * شاشة تعديل الفيديو المتقدمة مع تمبلتس جاهزة
 */

import React, { useState, useCallback } from "react";
import {
  View,
  ScrollView,
  Text,
  StyleSheet,
  TouchableOpacity,
  FlatList,
  Dimensions,
  Image,
} from "react-native";
import { useLanguage } from "@/lib/language-context";
import { useColors } from "@/hooks/use-colors";
import { useVideoEditing } from "@/lib/hooks/use-video-editing";
import { MaterialIcons } from "@expo/vector-icons";

const { width } = Dimensions.get("window");

interface VideoTemplate {
  id: string;
  name: string;
  description: string;
  thumbnail: string;
  category: "intro" | "outro" | "transition" | "effect" | "title" | "music";
  duration: number;
  presets: VideoPreset[];
}

interface VideoPreset {
  id: string;
  name: string;
  settings: {
    brightness: number;
    contrast: number;
    saturation: number;
    speed: number;
    blur: number;
  };
}

const videoTemplates: VideoTemplate[] = [
  {
    id: "1",
    name: "Cinematic Intro",
    description: "مقدمة سينمائية احترافية",
    thumbnail: "🎬",
    category: "intro",
    duration: 3,
    presets: [
      {
        id: "p1",
        name: "Dark & Bold",
        settings: {
          brightness: -20,
          contrast: 30,
          saturation: 10,
          speed: 1,
          blur: 0,
        },
      },
      {
        id: "p2",
        name: "Bright & Vibrant",
        settings: {
          brightness: 20,
          contrast: 15,
          saturation: 30,
          speed: 1,
          blur: 0,
        },
      },
    ],
  },
  {
    id: "2",
    name: "Smooth Transition",
    description: "انتقال سلس احترافي",
    thumbnail: "✨",
    category: "transition",
    duration: 1,
    presets: [
      {
        id: "p3",
        name: "Fade Out",
        settings: {
          brightness: 0,
          contrast: 0,
          saturation: 0,
          speed: 1,
          blur: 5,
        },
      },
      {
        id: "p4",
        name: "Slide Left",
        settings: {
          brightness: 0,
          contrast: 0,
          saturation: 0,
          speed: 1.5,
          blur: 0,
        },
      },
    ],
  },
  {
    id: "3",
    name: "Dynamic Title",
    description: "عنوان ديناميكي متحرك",
    thumbnail: "📝",
    category: "title",
    duration: 2,
    presets: [
      {
        id: "p5",
        name: "Pop Effect",
        settings: {
          brightness: 10,
          contrast: 20,
          saturation: 15,
          speed: 2,
          blur: 0,
        },
      },
    ],
  },
  {
    id: "4",
    name: "Color Grade",
    description: "تصحيح الألوان احترافي",
    thumbnail: "🎨",
    category: "effect",
    duration: 0,
    presets: [
      {
        id: "p6",
        name: "Warm Gold",
        settings: {
          brightness: 5,
          contrast: 10,
          saturation: 20,
          speed: 1,
          blur: 0,
        },
      },
      {
        id: "p7",
        name: "Cool Blue",
        settings: {
          brightness: -5,
          contrast: 15,
          saturation: -10,
          speed: 1,
          blur: 0,
        },
      },
      {
        id: "p8",
        name: "Vintage Film",
        settings: {
          brightness: 10,
          contrast: 5,
          saturation: -20,
          speed: 1,
          blur: 2,
        },
      },
    ],
  },
  {
    id: "5",
    name: "Music Beat Sync",
    description: "مزامنة مع نبضات الموسيقى",
    thumbnail: "🎵",
    category: "music",
    duration: 0,
    presets: [
      {
        id: "p9",
        name: "EDM Pulse",
        settings: {
          brightness: 0,
          contrast: 25,
          saturation: 20,
          speed: 1.2,
          blur: 0,
        },
      },
    ],
  },
  {
    id: "6",
    name: "Slow Motion",
    description: "حركة بطيئة احترافية",
    thumbnail: "🐢",
    category: "effect",
    duration: 0,
    presets: [
      {
        id: "p10",
        name: "0.5x Speed",
        settings: {
          brightness: 0,
          contrast: 0,
          saturation: 0,
          speed: 0.5,
          blur: 0,
        },
      },
      {
        id: "p11",
        name: "0.25x Speed",
        settings: {
          brightness: 0,
          contrast: 0,
          saturation: 0,
          speed: 0.25,
          blur: 0,
        },
      },
    ],
  },
];

export default function VideoEditingAdvanced() {
  const { t } = useLanguage();
  const colors = useColors();
  const textSecondary = colors.muted;
  const primaryForeground = colors.background;
  const card = colors.background;
  const { isProcessing, error } = useVideoEditing();
  
  const [selectedTemplate, setSelectedTemplate] = useState<VideoTemplate | null>(null);
  const [selectedPreset, setSelectedPreset] = useState<VideoPreset | null>(null);
  const [activeCategory, setActiveCategory] = useState<string>("all");
  const [customSettings, setCustomSettings] = useState({
    brightness: 0,
    contrast: 0,
    saturation: 0,
    speed: 1,
    blur: 0,
  });

  const categories = [
    { id: "all", label: "الكل", icon: "dashboard" },
    { id: "intro", label: "مقدمة", icon: "play-circle" },
    { id: "outro", label: "خاتمة", icon: "stop-circle" },
    { id: "transition", label: "انتقال", icon: "compare-arrows" },
    { id: "effect", label: "تأثير", icon: "blur-on" },
    { id: "title", label: "عنوان", icon: "text-fields" },
    { id: "music", label: "موسيقى", icon: "music-note" },
  ];

  const filteredTemplates =
    activeCategory === "all"
      ? videoTemplates
      : videoTemplates.filter((t) => t.category === activeCategory);

  const handleApplyPreset = useCallback((preset: VideoPreset) => {
    setCustomSettings(preset.settings);
    setSelectedPreset(preset);
  }, []);

  const handleResetSettings = useCallback(() => {
    setCustomSettings({
      brightness: 0,
      contrast: 0,
      saturation: 0,
      speed: 1,
      blur: 0,
    });
    setSelectedPreset(null);
  }, []);

  const renderTemplateCard = ({ item }: { item: VideoTemplate }) => (
    <TouchableOpacity
      style={[styles.templateCard, { backgroundColor: card, borderColor: colors.border }]}
      onPress={() => setSelectedTemplate(item)}
    >
      <View style={styles.templateThumbnail}>
        <Text style={styles.templateEmoji}>{item.thumbnail}</Text>
      </View>
      <Text style={[styles.templateName, { color: colors.text }]}>{item.name}</Text>
      <Text style={[styles.templateDesc, { color: textSecondary }]}>
        {item.description}
      </Text>
      <View style={styles.templateMeta}>
        <MaterialIcons
          name={categories.find((c) => c.id === item.category)?.icon as any || "dashboard"}
          size={14}
          color={textSecondary}
        />
        <Text style={[styles.templateCategory, { color: textSecondary }]}>
          {categories.find((c) => c.id === item.category)?.label}
        </Text>
      </View>
    </TouchableOpacity>
  );

  const renderCategoryButton = ({ item }: { item: typeof categories[0] }) => (
    <TouchableOpacity
      style={[
        styles.categoryButton,
        {
          backgroundColor:
            activeCategory === item.id ? colors.primary : card,
          borderColor: colors.border,
        },
      ]}
      onPress={() => setActiveCategory(item.id)}
    >
      <MaterialIcons
        name={item.icon as any}
        size={16}
        color={
          activeCategory === item.id
            ? primaryForeground
            : textSecondary
        }
      />
      <Text
        style={[
          styles.categoryLabel,
          {
            color:
              activeCategory === item.id
                ? primaryForeground
                : colors.text,
          },
        ]}
      >
        {item.label}
      </Text>
    </TouchableOpacity>
  );

  return (
    <ScrollView style={[styles.container, { backgroundColor: colors.background }]}>
      {/* Header */}
      <View style={styles.header}>
        <Text style={[styles.title, { color: colors.text }]}>تعديل الفيديو المتقدم</Text>
        <Text style={[styles.subtitle, { color: textSecondary }]}>
          اختر من تمبلتس احترافية جاهزة
        </Text>
      </View>

      {/* Categories */}
      <FlatList
        data={categories}
        renderItem={renderCategoryButton}
        keyExtractor={(item) => item.id}
        horizontal
        scrollEnabled={true}
        showsHorizontalScrollIndicator={false}
        contentContainerStyle={styles.categoriesContainer}
      />

      {/* Templates Grid */}
      <View style={styles.templatesGrid}>
        <FlatList
          data={filteredTemplates}
          renderItem={renderTemplateCard}
          keyExtractor={(item) => item.id}
          numColumns={2}
          scrollEnabled={false}
          columnWrapperStyle={styles.columnWrapper}
          contentContainerStyle={styles.gridContent}
        />
      </View>

      {/* Selected Template Details */}
      {selectedTemplate && (
        <View style={[styles.detailsPanel, { backgroundColor: card }]}>
          <View style={styles.detailsHeader}>
            <Text style={[styles.detailsTitle, { color: colors.text }]}>
              {selectedTemplate.name}
            </Text>
            <TouchableOpacity onPress={() => setSelectedTemplate(null)}>
              <MaterialIcons name="close" size={24} color={colors.text} />
            </TouchableOpacity>
          </View>

          <Text style={[styles.detailsDesc, { color: textSecondary }]}>
            {selectedTemplate.description}
          </Text>

          {/* Presets */}
          <View style={styles.presetsSection}>
            <Text style={[styles.sectionTitle, { color: colors.text }]}>
              الإعدادات المسبقة
            </Text>
            <FlatList
              data={selectedTemplate.presets}
              renderItem={({ item }) => (
                <TouchableOpacity
                  style={[
                    styles.presetButton,
                    {
                      backgroundColor:
                        selectedPreset?.id === item.id
                          ? colors.primary
                          : colors.background,
                      borderColor:
                        selectedPreset?.id === item.id
                          ? colors.primary
                          : colors.border,
                    },
                  ]}
                  onPress={() => handleApplyPreset(item)}
                >
                  <Text
                    style={[
                      styles.presetName,
                      {
                        color:
                          selectedPreset?.id === item.id
                            ? primaryForeground
                            : colors.text,
                      },
                    ]}
                  >
                    {item.name}
                  </Text>
                </TouchableOpacity>
              )}
              keyExtractor={(item) => item.id}
              scrollEnabled={false}
            />
          </View>

          {/* Custom Settings */}
          <View style={styles.settingsSection}>
            <Text style={[styles.sectionTitle, { color: colors.text }]}>
              الإعدادات المخصصة
            </Text>

            {[
              { key: "brightness", label: "السطوع", min: -100, max: 100 },
              { key: "contrast", label: "التباين", min: -100, max: 100 },
              { key: "saturation", label: "التشبع", min: -100, max: 100 },
              { key: "speed", label: "السرعة", min: 0.25, max: 2 },
              { key: "blur", label: "التمويه", min: 0, max: 50 },
            ].map((setting) => (
              <View key={setting.key} style={styles.settingRow}>
                <Text style={[styles.settingLabel, { color: colors.text }]}>
                  {setting.label}
                </Text>
                <View style={styles.settingControls}>
                  <TouchableOpacity
                    onPress={() =>
                      setCustomSettings((prev) => ({
                        ...prev,
                        [setting.key]:
                          Math.max(
                            setting.min,
                            (prev as any)[setting.key] - (setting.key === "speed" ? 0.25 : 5)
                          ),
                      }))
                    }
                  >
                    <MaterialIcons name="remove" size={20} color={colors.primary} />
                  </TouchableOpacity>
                  <Text style={[styles.settingValue, { color: colors.text }]}>
                    {(customSettings as any)[setting.key].toFixed(
                      setting.key === "speed" ? 2 : 0
                    )}
                  </Text>
                  <TouchableOpacity
                    onPress={() =>
                      setCustomSettings((prev) => ({
                        ...prev,
                        [setting.key]:
                          Math.min(
                            setting.max,
                            (prev as any)[setting.key] + (setting.key === "speed" ? 0.25 : 5)
                          ),
                      }))
                    }
                  >
                    <MaterialIcons name="add" size={20} color={colors.primary} />
                  </TouchableOpacity>
                </View>
              </View>
            ))}
          </View>

          {/* Action Buttons */}
          <View style={styles.actionButtons}>
            <TouchableOpacity
              style={[styles.actionButton, { backgroundColor: colors.primary }]}
              disabled={isProcessing}
            >
              <MaterialIcons
                name="check"
                size={20}
                color={primaryForeground}
              />
              <Text style={[styles.actionButtonText, { color: primaryForeground }]}>
                تطبيق
              </Text>
            </TouchableOpacity>
            <TouchableOpacity
              style={[styles.actionButton, { backgroundColor: card, borderColor: colors.border, borderWidth: 1 }]}
              onPress={handleResetSettings}
            >
              <MaterialIcons name="refresh" size={20} color={colors.primary} />
              <Text style={[styles.actionButtonText, { color: colors.primary }]}>
                إعادة تعيين
              </Text>
            </TouchableOpacity>
          </View>

          {error && (
            <View style={[styles.errorBox, { backgroundColor: "#FF5252" }]}>
              <Text style={styles.errorText}>{error}</Text>
            </View>
          )}
        </View>
      )}
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    padding: 16,
  },
  header: {
    marginBottom: 24,
  },
  title: {
    fontSize: 24,
    fontWeight: "bold",
    marginBottom: 8,
  },
  subtitle: {
    fontSize: 14,
  },
  categoriesContainer: {
    marginBottom: 24,
    paddingHorizontal: 0,
    gap: 8,
  },
  categoryButton: {
    flexDirection: "row",
    alignItems: "center",
    paddingHorizontal: 12,
    paddingVertical: 8,
    borderRadius: 8,
    borderWidth: 1,
    gap: 6,
    marginRight: 8,
  },
  categoryLabel: {
    fontSize: 12,
    fontWeight: "600",
  },
  templatesGrid: {
    marginBottom: 24,
  },
  columnWrapper: {
    gap: 12,
    marginBottom: 12,
  },
  gridContent: {
    paddingHorizontal: 0,
  },
  templateCard: {
    flex: 1,
    borderRadius: 12,
    padding: 12,
    borderWidth: 1,
    alignItems: "center",
  },
  templateThumbnail: {
    width: 60,
    height: 60,
    borderRadius: 8,
    justifyContent: "center",
    alignItems: "center",
    marginBottom: 8,
    backgroundColor: "rgba(0,0,0,0.05)",
  },
  templateEmoji: {
    fontSize: 32,
  },
  templateName: {
    fontSize: 14,
    fontWeight: "bold",
    marginBottom: 4,
    textAlign: "center",
  },
  templateDesc: {
    fontSize: 12,
    marginBottom: 8,
    textAlign: "center",
  },
  templateMeta: {
    flexDirection: "row",
    alignItems: "center",
    gap: 4,
  },
  templateCategory: {
    fontSize: 11,
  },
  detailsPanel: {
    borderRadius: 12,
    padding: 20,
    marginBottom: 24,
  },
  detailsHeader: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    marginBottom: 12,
  },
  detailsTitle: {
    fontSize: 18,
    fontWeight: "bold",
  },
  detailsDesc: {
    fontSize: 14,
    marginBottom: 20,
  },
  presetsSection: {
    marginBottom: 20,
  },
  sectionTitle: {
    fontSize: 14,
    fontWeight: "bold",
    marginBottom: 12,
  },
  presetButton: {
    paddingHorizontal: 12,
    paddingVertical: 10,
    borderRadius: 8,
    borderWidth: 1,
    marginBottom: 8,
  },
  presetName: {
    fontSize: 13,
    fontWeight: "600",
  },
  settingsSection: {
    marginBottom: 20,
  },
  settingRow: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    paddingVertical: 12,
    borderBottomWidth: 1,
    borderBottomColor: "rgba(0,0,0,0.1)",
  },
  settingLabel: {
    fontSize: 13,
    fontWeight: "600",
  },
  settingControls: {
    flexDirection: "row",
    alignItems: "center",
    gap: 12,
  },
  settingValue: {
    fontSize: 13,
    fontWeight: "600",
    minWidth: 40,
    textAlign: "center",
  },
  actionButtons: {
    flexDirection: "row",
    gap: 12,
    marginTop: 20,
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
  actionButtonText: {
    fontWeight: "600",
    fontSize: 14,
  },
  errorBox: {
    borderRadius: 8,
    padding: 12,
    marginTop: 12,
  },
  errorText: {
    color: "white",
    fontSize: 12,
  },
});
