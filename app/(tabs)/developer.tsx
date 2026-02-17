import { ScrollView, Text, View, Pressable, Linking } from "react-native";
import { ScreenContainer } from "@/components/screen-container";
import { useLanguage } from "@/lib/language-context";
import { MaterialIcons } from "@expo/vector-icons";
import { useColors } from "@/hooks/use-colors";

interface SocialLink {
  icon: string;
  label: string;
  url: string;
  color: string;
}

export default function DeveloperScreen() {
  const { t } = useLanguage();
  const colors = useColors();

  const socialLinks: SocialLink[] = [
    {
      icon: "language",
      label: t.developer.socialLinks.twitter,
      url: "https://twitter.com/knoux7",
      color: "#1DA1F2",
    },
    {
      icon: "people",
      label: t.developer.socialLinks.facebook,
      url: "https://www.facebook.com/share/1bXebP7S7D/",
      color: "#1877F2",
    },
    {
      icon: "image",
      label: t.developer.socialLinks.pinterest,
      url: "https://www.pinterest.com/knoux7",
      color: "#E60023",
    },
    {
      icon: "music-note",
      label: t.developer.socialLinks.tiktok,
      url: "https://www.tiktok.com/@knoux_7",
      color: "#000000",
    },
    {
      icon: "camera",
      label: t.developer.socialLinks.snapchat,
      url: "https://www.snapchat.com/add/knooux7",
      color: "#FFFC00",
    },
    {
      icon: "chat",
      label: t.developer.socialLinks.whatsapp,
      url: "https://wa.me/971503281920",
      color: "#25D366",
    },
  ];

  const handleOpenLink = async (url: string) => {
    try {
      const supported = await Linking.canOpenURL(url);
      if (supported) {
        await Linking.openURL(url);
      }
    } catch (error) {
      console.error("Failed to open link:", error);
    }
  };

  const handleSendEmail = () => {
    const email = t.developer.email;
    Linking.openURL(`mailto:${email}`);
  };

  return (
    <ScreenContainer className="p-4">
      <ScrollView contentContainerStyle={{ flexGrow: 1 }}>
        <View className="gap-6">
          {/* Header */}
          <View className="gap-2">
            <Text className="text-3xl font-bold text-foreground">{t.developer.title}</Text>
            <Text className="text-base text-muted">{t.developer.subtitle}</Text>
          </View>

          {/* Profile Card */}
          <View className="bg-surface rounded-2xl p-6 border border-border gap-4">
            {/* Profile Image */}
            <View className="items-center">
              <View className="w-24 h-24 rounded-full bg-primary items-center justify-center mb-4">
                <MaterialIcons name="person" size={48} color={colors.background} />
              </View>
              <Text className="text-2xl font-bold text-foreground text-center">{t.developer.name}</Text>
              <Text className="text-sm text-primary mt-1">{t.developer.role}</Text>
              <Text className="text-xs text-muted mt-1">{t.developer.location}</Text>
            </View>

            {/* Description */}
            <View className="gap-2">
              <Text className="text-sm text-muted leading-relaxed">{t.developer.description}</Text>
            </View>

            {/* Device Info */}
            <View className="bg-background rounded-lg p-3 gap-2">
              <View className="flex-row items-center gap-2">
                <MaterialIcons name="devices" size={16} color={colors.primary} />
                <Text className="text-xs text-muted">{t.developer.device}: Knoux7-Core</Text>
              </View>
            </View>
          </View>

          {/* Core Skills */}
          <View className="bg-surface rounded-2xl p-6 border border-border gap-4">
            <Text className="text-lg font-semibold text-foreground">{t.developer.coreSkills}</Text>
            <View className="gap-2">
              {t.developer.skills.map((skill, index) => (
                <View key={index} className="flex-row items-center gap-2">
                  <View className="w-2 h-2 bg-primary rounded-full" />
                  <Text className="text-sm text-foreground">{skill}</Text>
                </View>
              ))}
            </View>
          </View>

          {/* Signature Style */}
          <View className="bg-surface rounded-2xl p-6 border border-border gap-4">
            <Text className="text-lg font-semibold text-foreground">{t.developer.signatureStyle}</Text>
            <View className="flex-row gap-2 flex-wrap">
              {t.developer.styles.map((style, index) => (
                <View
                  key={index}
                  className="bg-primary px-3 py-2 rounded-full"
                >
                  <Text className="text-xs font-semibold text-background">{style}</Text>
                </View>
              ))}
            </View>
          </View>

          {/* Social Links */}
          <View className="bg-surface rounded-2xl p-6 border border-border gap-4">
            <Text className="text-lg font-semibold text-foreground">{t.developer.connectWithMe}</Text>
            <View className="gap-2">
              {socialLinks.map((link, index) => (
                <Pressable
                  key={index}
                  onPress={() => handleOpenLink(link.url)}
                  className="flex-row items-center gap-3 p-3 bg-background rounded-lg active:opacity-70"
                >
                  <View
                    className="w-10 h-10 rounded-full items-center justify-center"
                    style={{ backgroundColor: link.color + "20" }}
                  >
                    <MaterialIcons name={link.icon as any} size={20} color={link.color} />
                  </View>
                  <Text className="flex-1 text-sm font-semibold text-foreground">{link.label}</Text>
                  <MaterialIcons name="open-in-new" size={16} color={colors.muted} />
                </Pressable>
              ))}
            </View>
          </View>

          {/* Email Contact */}
          <View className="gap-2">
            <Pressable
              onPress={handleSendEmail}
              className="bg-primary py-4 px-6 rounded-full flex-row items-center justify-center gap-2 active:opacity-80"
            >
              <MaterialIcons name="email" size={20} color={colors.background} />
              <Text className="text-center text-base font-semibold text-background">
                {t.developer.email}
              </Text>
            </Pressable>
          </View>

          {/* Footer */}
          <View className="items-center gap-2 py-4">
            <Text className="text-xs text-muted">Made with passion by</Text>
            <Text className="text-xs text-primary font-semibold">Knoux Development</Text>
          </View>
        </View>
      </ScrollView>
    </ScreenContainer>
  );
}
