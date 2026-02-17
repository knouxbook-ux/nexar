import { ScrollView, Text, View, Pressable, TextInput, ActivityIndicator, Linking } from "react-native";
import { ScreenContainer } from "@/components/screen-container";
import { useLanguage } from "@/lib/language-context";
import { useState } from "react";
import { FirebaseService } from "@/lib/services/firebase-service";

export default function CustomerSupportScreen() {
  const { t, language } = useLanguage();
  const [isProcessing, setIsProcessing] = useState(false);
  const [email, setEmail] = useState("");
  const [message, setMessage] = useState("");
  const [licenseKey, setLicenseKey] = useState<string | null>(null);
  const [generatedKeys, setGeneratedKeys] = useState<string[]>([]);

  const handleGenerateLicenseKey = async () => {
    if (!email.trim()) {
      alert("Please enter your email");
      return;
    }

    setIsProcessing(true);
    try {
      const key = await FirebaseService.generateLicenseKey("user_123");
      setLicenseKey(key);
      setGeneratedKeys([...generatedKeys, key]);
      setEmail("");
    } catch (error) {
      console.error("License key generation error:", error);
      alert("Failed to generate license key");
    } finally {
      setIsProcessing(false);
    }
  };

  const handleSendMessage = async () => {
    if (!email.trim() || !message.trim()) {
      alert("Please fill in all fields");
      return;
    }

    setIsProcessing(true);
    try {
      // Simulate sending message
      await new Promise((resolve) => setTimeout(resolve, 1500));
      alert("Message sent successfully! We'll get back to you soon.");
      setEmail("");
      setMessage("");
    } catch (error) {
      console.error("Message send error:", error);
      alert("Failed to send message");
    } finally {
      setIsProcessing(false);
    }
  };

  const handleCopyKey = (key: string) => {
    // In a real app, this would copy to clipboard
    alert(`License Key: ${key}\n\nCopied to clipboard!`);
  };

  const handleContactWhatsApp = () => {
    Linking.openURL("https://wa.me/971503281920?text=I%20need%20a%20premium%20license%20key");
  };

  const handleContactEmail = () => {
    Linking.openURL("mailto:contact@knoux.io?subject=Premium%20License%20Key%20Request");
  };

  return (
    <ScreenContainer className={`flex-1 ${language === "ar" ? "flex-row-reverse" : ""}`}>
      <ScrollView contentContainerStyle={{ flexGrow: 1 }} className="p-4">
        <View className="gap-6">
          {/* Header */}
          <View className="gap-2">
            <Text className="text-3xl font-bold text-foreground">
              Customer Support
            </Text>
            <Text className="text-sm text-muted">
              Get your premium license key
            </Text>
          </View>

          {/* Quick Contact Methods */}
          <View className="bg-surface rounded-2xl p-4 border border-border gap-3">
            <Text className="text-lg font-semibold text-foreground mb-2">
              Quick Contact
            </Text>
            <Pressable
              onPress={handleContactWhatsApp}
              className="bg-primary rounded-lg p-3 flex-row items-center gap-2 active:opacity-70"
            >
              <Text className="text-base">💬</Text>
              <Text className="text-base font-semibold text-background flex-1">
                WhatsApp Support
              </Text>
              <Text className="text-xs text-background">→</Text>
            </Pressable>
            <Pressable
              onPress={handleContactEmail}
              className="bg-primary rounded-lg p-3 flex-row items-center gap-2 active:opacity-70"
            >
              <Text className="text-base">📧</Text>
              <Text className="text-base font-semibold text-background flex-1">
                Email Support
              </Text>
              <Text className="text-xs text-background">→</Text>
            </Pressable>
          </View>

          {/* License Key Generation */}
          <View className="bg-surface rounded-2xl p-4 border border-border gap-3">
            <Text className="text-lg font-semibold text-foreground mb-2">
              Generate Premium License
            </Text>
            <TextInput
              placeholder="Enter your email"
              value={email}
              onChangeText={setEmail}
              className="bg-background rounded-lg p-3 text-foreground border border-border"
              placeholderTextColor="#999"
            />
            <Pressable
              onPress={handleGenerateLicenseKey}
              disabled={isProcessing}
              className={`py-3 rounded-lg items-center ${
                isProcessing ? "bg-gray-400" : "bg-primary"
              }`}
            >
              {isProcessing ? (
                <ActivityIndicator color="#fff" />
              ) : (
                <Text className="text-base font-semibold text-background">
                  Generate License Key
                </Text>
              )}
            </Pressable>
          </View>

          {/* Generated License Key Display */}
          {licenseKey && (
            <View className="bg-success/10 rounded-2xl p-4 border border-success gap-3">
              <Text className="text-lg font-semibold text-foreground">
                Your License Key
              </Text>
              <View className="bg-background rounded-lg p-3 border border-success">
                <Text className="text-sm font-mono text-primary text-center break-words">
                  {licenseKey}
                </Text>
              </View>
              <Pressable
                onPress={() => handleCopyKey(licenseKey)}
                className="bg-success rounded-lg p-3 items-center active:opacity-70"
              >
                <Text className="text-base font-semibold text-background">
                  Copy License Key
                </Text>
              </Pressable>
              <Text className="text-xs text-muted text-center">
                Keep this key safe. You&apos;ll need it to activate premium features.
              </Text>
            </View>
          )}

          {/* Contact Form */}
          <View className="bg-surface rounded-2xl p-4 border border-border gap-3">
            <Text className="text-lg font-semibold text-foreground mb-2">
              Send Message
            </Text>
            <TextInput
              placeholder="Your email"
              value={email}
              onChangeText={setEmail}
              className="bg-background rounded-lg p-3 text-foreground border border-border"
              placeholderTextColor="#999"
            />
            <TextInput
              placeholder="Your message"
              value={message}
              onChangeText={setMessage}
              multiline
              numberOfLines={4}
              className="bg-background rounded-lg p-3 text-foreground border border-border"
              placeholderTextColor="#999"
            />
            <Pressable
              onPress={handleSendMessage}
              disabled={isProcessing}
              className={`py-3 rounded-lg items-center ${
                isProcessing ? "bg-gray-400" : "bg-primary"
              }`}
            >
              {isProcessing ? (
                <ActivityIndicator color="#fff" />
              ) : (
                <Text className="text-base font-semibold text-background">
                  Send Message
                </Text>
              )}
            </Pressable>
          </View>

          {/* Generated Keys History */}
          {generatedKeys.length > 0 && (
            <View className="bg-surface rounded-2xl p-4 border border-border">
              <Text className="text-lg font-semibold text-foreground mb-3">
                Generated Keys
              </Text>
              <View className="gap-2">
                {generatedKeys.map((key, i) => (
                  <Pressable
                    key={i}
                    onPress={() => handleCopyKey(key)}
                    className="bg-background rounded-lg p-2 flex-row items-center justify-between border border-border"
                  >
                    <Text className="text-xs font-mono text-primary flex-1">
                      {key.substring(0, 12)}...
                    </Text>
                    <Text className="text-xs text-muted">Copy</Text>
                  </Pressable>
                ))}
              </View>
            </View>
          )}

          {/* Support Info */}
          <View className="bg-surface rounded-2xl p-4 border border-border">
            <Text className="text-lg font-semibold text-foreground mb-3">
              Support Info
            </Text>
            <View className="gap-2">
              <View className="flex-row items-center gap-2">
                <View className="w-2 h-2 rounded-full bg-primary" />
                <Text className="text-sm text-foreground">
                  Response time: Within 24 hours
                </Text>
              </View>
              <View className="flex-row items-center gap-2">
                <View className="w-2 h-2 rounded-full bg-primary" />
                <Text className="text-sm text-foreground">
                  Email: contact@knoux.io
                </Text>
              </View>
              <View className="flex-row items-center gap-2">
                <View className="w-2 h-2 rounded-full bg-primary" />
                <Text className="text-sm text-foreground">
                  WhatsApp: +971 50 328 1920
                </Text>
              </View>
              <View className="flex-row items-center gap-2">
                <View className="w-2 h-2 rounded-full bg-primary" />
                <Text className="text-sm text-foreground">
                  Location: Abu Dhabi, UAE
                </Text>
              </View>
            </View>
          </View>
        </View>
      </ScrollView>
    </ScreenContainer>
  );
}
