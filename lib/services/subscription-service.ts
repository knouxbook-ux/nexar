/**
 * SubscriptionService - Manage subscriptions and payments
 */

export type SubscriptionTier = "free" | "pro" | "premium";

export interface SubscriptionPlan {
  id: string;
  name: string;
  tier: SubscriptionTier;
  price: number;
  currency: string;
  billingPeriod: "monthly" | "yearly";
  features: string[];
  maxRecordingDuration: number; // minutes, -1 for unlimited
  maxStorageSize: number; // MB, -1 for unlimited
  maxConcurrentRecordings: number;
  prioritySupport: boolean;
  customBranding: boolean;
  advancedAnalytics: boolean;
  cloudStorage: boolean;
}

export interface UserSubscription {
  userId: string;
  tier: SubscriptionTier;
  planId: string;
  startDate: number;
  endDate: number;
  autoRenew: boolean;
  paymentMethod: "apple_pay" | "google_play" | "credit_card";
  transactionId: string;
  status: "active" | "expired" | "cancelled" | "pending";
}

export interface PaymentTransaction {
  id: string;
  userId: string;
  planId: string;
  amount: number;
  currency: string;
  status: "pending" | "completed" | "failed" | "refunded";
  timestamp: number;
  paymentMethod: "apple_pay" | "google_play" | "credit_card";
  receiptData?: string;
}

class SubscriptionServiceClass {
  private subscriptionPlans: Map<string, SubscriptionPlan> = new Map();
  private userSubscriptions: Map<string, UserSubscription> = new Map();
  private transactions: Map<string, PaymentTransaction> = new Map();
  private listeners: Map<string, Function[]> = new Map();

  constructor() {
    this.initializeDefaultPlans();
  }

  private initializeDefaultPlans(): void {
    const plans: SubscriptionPlan[] = [
      {
        id: "plan_free",
        name: "Free",
        tier: "free",
        price: 0,
        currency: "USD",
        billingPeriod: "monthly",
        features: [
          "Basic screen recording",
          "720p resolution",
          "30 minutes max duration",
          "1 concurrent recording",
          "Basic editing",
        ],
        maxRecordingDuration: 30,
        maxStorageSize: 500,
        maxConcurrentRecordings: 1,
        prioritySupport: false,
        customBranding: false,
        advancedAnalytics: false,
        cloudStorage: false,
      },
      {
        id: "plan_pro",
        name: "Pro",
        tier: "pro",
        price: 9.99,
        currency: "USD",
        billingPeriod: "monthly",
        features: [
          "Full HD recording",
          "1080p resolution",
          "Unlimited duration",
          "2 concurrent recordings",
          "Advanced editing",
          "Cloud backup",
          "Analytics",
          "Email support",
        ],
        maxRecordingDuration: -1,
        maxStorageSize: 5000,
        maxConcurrentRecordings: 2,
        prioritySupport: false,
        customBranding: false,
        advancedAnalytics: true,
        cloudStorage: true,
      },
      {
        id: "plan_premium",
        name: "Premium",
        tier: "premium",
        price: 24.99,
        currency: "USD",
        billingPeriod: "monthly",
        features: [
          "4K recording",
          "4K resolution",
          "Unlimited duration",
          "Unlimited concurrent recordings",
          "Professional editing",
          "Cloud backup",
          "Advanced analytics",
          "Priority support",
          "Custom branding",
          "Team collaboration",
          "API access",
        ],
        maxRecordingDuration: -1,
        maxStorageSize: -1,
        maxConcurrentRecordings: -1,
        prioritySupport: true,
        customBranding: true,
        advancedAnalytics: true,
        cloudStorage: true,
      },
    ];

    plans.forEach((plan) => {
      this.subscriptionPlans.set(plan.id, plan);
    });
  }

  getSubscriptionPlans(): SubscriptionPlan[] {
    return Array.from(this.subscriptionPlans.values());
  }

  getPlan(planId: string): SubscriptionPlan | undefined {
    return this.subscriptionPlans.get(planId);
  }

  async purchaseSubscription(
    userId: string,
    planId: string,
    paymentMethod: "apple_pay" | "google_play" | "credit_card"
  ): Promise<UserSubscription> {
    try {
      const plan = this.subscriptionPlans.get(planId);
      if (!plan) {
        throw new Error("Plan not found");
      }

      this.emit("purchaseStarted", { userId, planId });

      // Simulate payment processing
      await new Promise((resolve) => setTimeout(resolve, 2000));

      const now = Date.now();
      const endDate =
        plan.billingPeriod === "monthly"
          ? now + 30 * 24 * 60 * 60 * 1000
          : now + 365 * 24 * 60 * 60 * 1000;

      const subscription: UserSubscription = {
        userId,
        tier: plan.tier,
        planId,
        startDate: now,
        endDate,
        autoRenew: true,
        paymentMethod,
        transactionId: `txn_${Date.now()}`,
        status: "active",
      };

      this.userSubscriptions.set(userId, subscription);

      // Record transaction
      const transaction: PaymentTransaction = {
        id: subscription.transactionId,
        userId,
        planId,
        amount: plan.price,
        currency: plan.currency,
        status: "completed",
        timestamp: now,
        paymentMethod,
      };

      this.transactions.set(transaction.id, transaction);

      this.emit("purchaseCompleted", { subscription, transaction });
      return subscription;
    } catch (error) {
      this.emit("purchaseError", error);
      throw error;
    }
  }

  async upgradeSubscription(
    userId: string,
    newPlanId: string
  ): Promise<UserSubscription> {
    try {
      const currentSubscription = this.userSubscriptions.get(userId);
      if (!currentSubscription) {
        throw new Error("No active subscription");
      }

      const newPlan = this.subscriptionPlans.get(newPlanId);
      if (!newPlan) {
        throw new Error("Plan not found");
      }

      this.emit("upgradeStarted", { userId, newPlanId });

      // Simulate upgrade processing
      await new Promise((resolve) => setTimeout(resolve, 1000));

      const now = Date.now();
      const endDate =
        newPlan.billingPeriod === "monthly"
          ? now + 30 * 24 * 60 * 60 * 1000
          : now + 365 * 24 * 60 * 60 * 1000;

      const updatedSubscription: UserSubscription = {
        ...currentSubscription,
        tier: newPlan.tier,
        planId: newPlanId,
        startDate: now,
        endDate,
        transactionId: `txn_${Date.now()}`,
      };

      this.userSubscriptions.set(userId, updatedSubscription);

      this.emit("upgradeCompleted", { subscription: updatedSubscription });
      return updatedSubscription;
    } catch (error) {
      this.emit("upgradeError", error);
      throw error;
    }
  }

  async cancelSubscription(userId: string): Promise<void> {
    try {
      const subscription = this.userSubscriptions.get(userId);
      if (!subscription) {
        throw new Error("No active subscription");
      }

      subscription.status = "cancelled";
      subscription.autoRenew = false;

      this.emit("subscriptionCancelled", { userId });
    } catch (error) {
      this.emit("cancellationError", error);
      throw error;
    }
  }

  getUserSubscription(userId: string): UserSubscription | undefined {
    return this.userSubscriptions.get(userId);
  }

  isSubscriptionActive(userId: string): boolean {
    const subscription = this.userSubscriptions.get(userId);
    if (!subscription) return false;
    return subscription.status === "active" && subscription.endDate > Date.now();
  }

  hasFeature(userId: string, feature: string): boolean {
    const subscription = this.userSubscriptions.get(userId);
    if (!subscription) return false;

    const plan = this.subscriptionPlans.get(subscription.planId);
    if (!plan) return false;

    return plan.features.includes(feature);
  }

  getFeatureLimit(userId: string, feature: string): number {
    const subscription = this.userSubscriptions.get(userId);
    if (!subscription) return 0;

    const plan = this.subscriptionPlans.get(subscription.planId);
    if (!plan) return 0;

    switch (feature) {
      case "maxRecordingDuration":
        return plan.maxRecordingDuration;
      case "maxStorageSize":
        return plan.maxStorageSize;
      case "maxConcurrentRecordings":
        return plan.maxConcurrentRecordings;
      default:
        return 0;
    }
  }

  getTransactionHistory(userId: string): PaymentTransaction[] {
    const userTransactions: PaymentTransaction[] = [];
    this.transactions.forEach((txn) => {
      if (txn.userId === userId) {
        userTransactions.push(txn);
      }
    });
    return userTransactions.sort((a, b) => b.timestamp - a.timestamp);
  }

  on(event: string, cb: Function): void {
    if (!this.listeners.has(event)) this.listeners.set(event, []);
    this.listeners.get(event)!.push(cb);
  }

  off(event: string, cb: Function): void {
    this.listeners.set(
      event,
      (this.listeners.get(event) || []).filter((c) => c !== cb)
    );
  }

  private emit(event: string, data: any): void {
    (this.listeners.get(event) || []).forEach((cb) => cb(data));
  }
}

export const SubscriptionService = new SubscriptionServiceClass();
