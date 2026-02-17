import { ScrollView, Text, View, Pressable, ActivityIndicator } from "react-native";
import { ScreenContainer } from "@/components/screen-container";
import { useLanguage } from "@/lib/language-context";
import { useState } from "react";
import { SubscriptionService } from "@/lib/services/subscription-service";

export default function SubscriptionsScreen() {
  const { t, language } = useLanguage();
  const [isProcessing, setIsProcessing] = useState(false);
  const [selectedPlan, setSelectedPlan] = useState<string | null>(null);
  const [activeSubscription, setActiveSubscription] = useState<string>("free");

  const plans = SubscriptionService.getSubscriptionPlans();

  const handlePurchase = async (planId: string) => {
    setIsProcessing(true);
    try {
      const subscription = await SubscriptionService.purchaseSubscription(
        "user_123",
        planId,
        "apple_pay"
      );
      setActiveSubscription(subscription.tier);
      setSelectedPlan(null);
    } catch (error) {
      console.error("Purchase error:", error);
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
              Subscription Plans
            </Text>
            <Text className="text-sm text-muted">
              Choose the perfect plan for your needs
            </Text>
          </View>

          {/* Plans */}
          <View className="gap-4">
            {plans.map((plan) => (
              <View
                key={plan.id}
                className={`rounded-2xl p-4 border ${
                  activeSubscription === plan.tier
                    ? "border-primary bg-primary/5"
                    : "border-border bg-surface"
                }`}
              >
                {/* Plan Header */}
                <View className="flex-row items-center justify-between mb-3">
                  <View>
                    <Text className="text-xl font-bold text-foreground">
                      {plan.name}
                    </Text>
                    <Text className="text-sm text-muted">{plan.billingPeriod}</Text>
                  </View>
                  {activeSubscription === plan.tier && (
                    <View className="bg-success px-3 py-1 rounded-full">
                      <Text className="text-xs font-semibold text-background">
                        Active
                      </Text>
                    </View>
                  )}
                </View>

                {/* Price */}
                <View className="mb-4">
                  <Text className="text-3xl font-bold text-primary">
                    ${plan.price}
                  </Text>
                  <Text className="text-xs text-muted">per {plan.billingPeriod}</Text>
                </View>

                {/* Features */}
                <View className="gap-2 mb-4">
                  {plan.features.slice(0, 5).map((feature, i) => (
                    <View key={i} className="flex-row items-center gap-2">
                      <View className="w-2 h-2 rounded-full bg-primary" />
                      <Text className="text-sm text-foreground">{feature}</Text>
                    </View>
                  ))}
                  {plan.features.length > 5 && (
                    <Text className="text-xs text-muted mt-2">
                      +{plan.features.length - 5} more features
                    </Text>
                  )}
                </View>

                {/* Action Button */}
                {activeSubscription !== plan.tier && (
                  <Pressable
                    onPress={() => handlePurchase(plan.id)}
                    disabled={isProcessing}
                    className={`py-3 rounded-lg items-center ${
                      isProcessing ? "bg-gray-400" : "bg-primary"
                    }`}
                  >
                    {isProcessing ? (
                      <ActivityIndicator color="#fff" />
                    ) : (
                      <Text className="text-base font-semibold text-background">
                        {plan.price === 0 ? "Get Free" : "Subscribe Now"}
                      </Text>
                    )}
                  </Pressable>
                )}
              </View>
            ))}
          </View>

          {/* Comparison Table */}
          <View className="bg-surface rounded-2xl p-4 border border-border">
            <Text className="text-lg font-semibold text-foreground mb-4">
              Feature Comparison
            </Text>
            <View className="gap-3">
              {[
                { feature: "Recording Duration", free: "30 min", pro: "Unlimited", premium: "Unlimited" },
                { feature: "Resolution", free: "720p", pro: "1080p", premium: "4K" },
                { feature: "Cloud Storage", free: "No", pro: "5GB", premium: "Unlimited" },
                { feature: "Concurrent Recordings", free: "1", pro: "2", premium: "Unlimited" },
                { feature: "Priority Support", free: "No", pro: "No", premium: "Yes" },
              ].map((row, i) => (
                <View key={i} className="flex-row items-center justify-between py-2 border-b border-border">
                  <Text className="text-sm text-foreground flex-1">{row.feature}</Text>
                  <Text className="text-sm text-muted flex-1 text-center">{row.free}</Text>
                  <Text className="text-sm text-muted flex-1 text-center">{row.pro}</Text>
                  <Text className="text-sm text-muted flex-1 text-center">{row.premium}</Text>
                </View>
              ))}
            </View>
          </View>

          {/* FAQ */}
          <View className="bg-surface rounded-2xl p-4 border border-border">
            <Text className="text-lg font-semibold text-foreground mb-3">
              FAQ
            </Text>
            <View className="gap-3">
              <View>
                <Text className="text-sm font-semibold text-foreground mb-1">
                  Can I change my plan anytime?
                </Text>
                <Text className="text-xs text-muted">
                  Yes, you can upgrade or downgrade your plan at any time.
                </Text>
              </View>
              <View>
                <Text className="text-sm font-semibold text-foreground mb-1">
                  Is there a free trial?
                </Text>
                <Text className="text-xs text-muted">
                  Yes, the Free plan includes all basic features with limitations.
                </Text>
              </View>
              <View>
                <Text className="text-sm font-semibold text-foreground mb-1">
                  What payment methods do you accept?
                </Text>
                <Text className="text-xs text-muted">
                  We accept Apple Pay, Google Play, and credit cards.
                </Text>
              </View>
            </View>
          </View>
        </View>
      </ScrollView>
    </ScreenContainer>
  );
}
