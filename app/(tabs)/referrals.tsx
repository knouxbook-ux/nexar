import { ScrollView, Text, View, Pressable, Share, ActivityIndicator } from "react-native";
import { ScreenContainer } from "@/components/screen-container";
import { useLanguage } from "@/lib/language-context";
import { useState } from "react";
import { ReferralService } from "@/lib/services/referral-service";

export default function ReferralsScreen() {
  const { t, language } = useLanguage();
  const [referralCode, setReferralCode] = useState<string | null>(null);
  const [isGenerating, setIsGenerating] = useState(false);
  const [isRequesting, setIsRequesting] = useState(false);

  const stats = ReferralService.getReferralStats("user_123");
  const referredUsers = ReferralService.getReferredUsers("user_123");
  const commissionHistory = ReferralService.getCommissionHistory("user_123");

  const handleGenerateCode = async () => {
    setIsGenerating(true);
    try {
      const code = ReferralService.generateReferralCode("user_123", 10);
      setReferralCode(code.code);
    } catch (error) {
      console.error("Code generation error:", error);
      alert("Failed to generate referral code");
    } finally {
      setIsGenerating(false);
    }
  };

  const handleShareCode = async () => {
    if (!referralCode) return;

    try {
      await Share.share({
        message: `Join me on Knoux Nexar Pro! Use my referral code ${referralCode} to get 10% discount. Download now!`,
        title: "Knoux Nexar Pro Referral",
      });
    } catch (error) {
      console.error("Share error:", error);
    }
  };

  const handleRequestPayout = async () => {
    setIsRequesting(true);
    try {
      const success = await ReferralService.requestPayout("user_123", stats.pendingEarnings);
      if (success) {
        alert(`Payout of $${stats.pendingEarnings.toFixed(2)} requested successfully!`);
      } else {
        alert("Insufficient pending earnings");
      }
    } catch (error) {
      console.error("Payout request error:", error);
      alert("Failed to request payout");
    } finally {
      setIsRequesting(false);
    }
  };

  return (
    <ScreenContainer className={`flex-1 ${language === "ar" ? "flex-row-reverse" : ""}`}>
      <ScrollView contentContainerStyle={{ flexGrow: 1 }} className="p-4">
        <View className="gap-6">
          {/* Header */}
          <View className="gap-2">
            <Text className="text-3xl font-bold text-foreground">
              Referral Program
            </Text>
            <Text className="text-sm text-muted">
              Earn money by inviting friends
            </Text>
          </View>

          {/* Earnings Summary */}
          <View className="grid grid-cols-2 gap-3">
            <View className="bg-primary/10 rounded-2xl p-4 border border-primary gap-2">
              <Text className="text-xs text-primary font-semibold">Total Earnings</Text>
              <Text className="text-2xl font-bold text-primary">
                ${stats.totalEarnings.toFixed(2)}
              </Text>
            </View>
            <View className="bg-success/10 rounded-2xl p-4 border border-success gap-2">
              <Text className="text-xs text-success font-semibold">Pending</Text>
              <Text className="text-2xl font-bold text-success">
                ${stats.pendingEarnings.toFixed(2)}
              </Text>
            </View>
            <View className="bg-warning/10 rounded-2xl p-4 border border-warning gap-2">
              <Text className="text-xs text-warning font-semibold">Active Referrals</Text>
              <Text className="text-2xl font-bold text-warning">
                {stats.activeReferrals}
              </Text>
            </View>
            <View className="bg-info/10 rounded-2xl p-4 border border-info gap-2">
              <Text className="text-xs text-info font-semibold">Total Referrals</Text>
              <Text className="text-2xl font-bold text-info">
                {stats.totalReferrals}
              </Text>
            </View>
          </View>

          {/* Referral Code */}
          <View className="bg-surface rounded-2xl p-4 border border-border gap-3">
            <Text className="text-lg font-semibold text-foreground">
              Your Referral Code
            </Text>
            {!referralCode ? (
              <Pressable
                onPress={handleGenerateCode}
                disabled={isGenerating}
                className={`py-3 rounded-lg items-center ${
                  isGenerating ? "bg-gray-400" : "bg-primary"
                }`}
              >
                {isGenerating ? (
                  <ActivityIndicator color="#fff" />
                ) : (
                  <Text className="text-base font-semibold text-background">
                    Generate Referral Code
                  </Text>
                )}
              </Pressable>
            ) : (
              <View className="gap-2">
                <View className="bg-background rounded-lg p-3 border border-primary">
                  <Text className="text-lg font-mono font-bold text-primary text-center">
                    {referralCode}
                  </Text>
                </View>
                <Pressable
                  onPress={handleShareCode}
                  className="bg-primary rounded-lg p-3 items-center active:opacity-70"
                >
                  <Text className="text-base font-semibold text-background">
                    Share Code
                  </Text>
                </Pressable>
              </View>
            )}
          </View>

          {/* How It Works */}
          <View className="bg-surface rounded-2xl p-4 border border-border gap-3">
            <Text className="text-lg font-semibold text-foreground mb-2">
              How It Works
            </Text>
            {[
              { step: 1, title: "Share Your Code", desc: "Send your referral code to friends" },
              { step: 2, title: "They Sign Up", desc: "Friends use your code at signup" },
              { step: 3, title: "They Subscribe", desc: "Friends subscribe to a plan" },
              { step: 4, title: "You Earn", desc: "Get 10-20% commission on their subscription" },
            ].map((item) => (
              <View key={item.step} className="flex-row gap-3 mb-2">
                <View className="w-8 h-8 rounded-full bg-primary items-center justify-center">
                  <Text className="text-sm font-bold text-background">{item.step}</Text>
                </View>
                <View className="flex-1">
                  <Text className="text-base font-semibold text-foreground">
                    {item.title}
                  </Text>
                  <Text className="text-sm text-muted">{item.desc}</Text>
                </View>
              </View>
            ))}
          </View>

          {/* Payout Section */}
          {stats.pendingEarnings > 0 && (
            <View className="bg-success/10 rounded-2xl p-4 border border-success gap-3">
              <Text className="text-lg font-semibold text-foreground">
                Ready to Withdraw
              </Text>
              <Text className="text-sm text-muted">
                You have ${stats.pendingEarnings.toFixed(2)} available for withdrawal
              </Text>
              <Pressable
                onPress={handleRequestPayout}
                disabled={isRequesting}
                className={`py-3 rounded-lg items-center ${
                  isRequesting ? "bg-gray-400" : "bg-success"
                }`}
              >
                {isRequesting ? (
                  <ActivityIndicator color="#fff" />
                ) : (
                  <Text className="text-base font-semibold text-background">
                    Request Payout
                  </Text>
                )}
              </Pressable>
            </View>
          )}

          {/* Referred Users */}
          {referredUsers.length > 0 && (
            <View className="bg-surface rounded-2xl p-4 border border-border">
              <Text className="text-lg font-semibold text-foreground mb-3">
                Referred Users ({referredUsers.length})
              </Text>
              <View className="gap-2">
                {referredUsers.map((user) => (
                  <View
                    key={user.id}
                    className="bg-background rounded-lg p-3 flex-row items-center justify-between border border-border"
                  >
                    <View className="flex-1">
                      <Text className="text-sm font-semibold text-foreground">
                        {user.subscriptionTier.toUpperCase()} Plan
                      </Text>
                      <Text className="text-xs text-muted">
                        Joined {new Date(user.signupDate).toLocaleDateString()}
                      </Text>
                    </View>
                    <Text className="text-sm font-bold text-primary">
                      +${user.commissionEarned.toFixed(2)}
                    </Text>
                  </View>
                ))}
              </View>
            </View>
          )}

          {/* Commission History */}
          {commissionHistory.length > 0 && (
            <View className="bg-surface rounded-2xl p-4 border border-border">
              <Text className="text-lg font-semibold text-foreground mb-3">
                Commission History
              </Text>
              <View className="gap-2">
                {commissionHistory.slice(0, 5).map((commission) => (
                  <View
                    key={commission.id}
                    className="bg-background rounded-lg p-3 flex-row items-center justify-between border border-border"
                  >
                    <View className="flex-1">
                      <Text className="text-sm font-semibold text-foreground">
                        {commission.percentage.toFixed(0)}% Commission
                      </Text>
                      <Text className="text-xs text-muted">
                        {new Date(commission.date).toLocaleDateString()}
                      </Text>
                    </View>
                    <View className="items-end">
                      <Text className="text-sm font-bold text-primary">
                        +${commission.amount.toFixed(2)}
                      </Text>
                      <Text className="text-xs text-muted capitalize">
                        {commission.status}
                      </Text>
                    </View>
                  </View>
                ))}
              </View>
            </View>
          )}
        </View>
      </ScrollView>
    </ScreenContainer>
  );
}
