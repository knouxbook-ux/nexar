/**
 * Monetization Service
 * خدمة نظام الربح والاشتراكات
 */

import { EventEmitter } from "events";

export interface SubscriptionPlan {
  id: string;
  name: string;
  price: number;
  currency: string;
  billingCycle: "monthly" | "yearly";
  features: string[];
  maxStorage: number; // GB
  maxExportQuality: "720p" | "1080p" | "2k" | "4k";
  aiToolsLimit: number;
  collaborators: number;
  customBranding: boolean;
}

export interface UserSubscription {
  userId: string;
  planId: string;
  status: "active" | "cancelled" | "expired" | "pending";
  startDate: Date;
  endDate: Date;
  renewalDate: Date;
  autoRenew: boolean;
  paymentMethod: string;
}

export interface Revenue {
  id: string;
  userId: string;
  type: "subscription" | "template_sale" | "preset_sale" | "affiliate";
  amount: number;
  currency: string;
  date: Date;
  description: string;
}

export interface CreatorMarketplaceItem {
  id: string;
  creatorId: string;
  type: "template" | "preset" | "filter" | "effect";
  name: string;
  description: string;
  price: number;
  currency: string;
  downloads: number;
  rating: number;
  reviews: number;
  thumbnail: string;
  category: string;
  tags: string[];
  createdAt: Date;
  updatedAt: Date;
}

export interface AffiliateProgram {
  id: string;
  creatorId: string;
  status: "active" | "pending" | "suspended";
  commissionRate: number; // percentage
  totalEarnings: number;
  totalReferrals: number;
  referralLink: string;
  joinDate: Date;
}

const defaultPlans: SubscriptionPlan[] = [
  {
    id: "free",
    name: "مجاني",
    price: 0,
    currency: "USD",
    billingCycle: "monthly",
    features: [
      "تسجيل الشاشة الأساسي",
      "تحرير بسيط",
      "علامة مائية",
      "تصدير 720p",
    ],
    maxStorage: 5,
    maxExportQuality: "720p",
    aiToolsLimit: 5,
    collaborators: 0,
    customBranding: false,
  },
  {
    id: "pro",
    name: "Pro",
    price: 9.99,
    currency: "USD",
    billingCycle: "monthly",
    features: [
      "تسجيل 4K",
      "أدوات تحرير متقدمة",
      "بدون علامة مائية",
      "AI محسنات",
      "مزامنة سحابية",
    ],
    maxStorage: 100,
    maxExportQuality: "4k",
    aiToolsLimit: 50,
    collaborators: 3,
    customBranding: true,
  },
  {
    id: "studio",
    name: "Studio",
    price: 19.99,
    currency: "USD",
    billingCycle: "monthly",
    features: [
      "كل ميزات Pro",
      "تعاون جماعي غير محدود",
      "دعم الأولوية",
      "قوالب احترافية",
      "تحليلات متقدمة",
    ],
    maxStorage: 500,
    maxExportQuality: "4k",
    aiToolsLimit: 500,
    collaborators: 50,
    customBranding: true,
  },
  {
    id: "enterprise",
    name: "Enterprise",
    price: 99.99,
    currency: "USD",
    billingCycle: "monthly",
    features: [
      "كل الميزات",
      "API مخصص",
      "دعم 24/7",
      "استشارات متخصصة",
      "خادم مخصص",
    ],
    maxStorage: 5000,
    maxExportQuality: "4k",
    aiToolsLimit: 10000,
    collaborators: 500,
    customBranding: true,
  },
];

class MonetizationService extends EventEmitter {
  private subscriptions: Map<string, UserSubscription> = new Map();
  private revenues: Map<string, Revenue[]> = new Map();
  private marketplaceItems: Map<string, CreatorMarketplaceItem> = new Map();
  private affiliatePrograms: Map<string, AffiliateProgram> = new Map();
  private plans: Map<string, SubscriptionPlan> = new Map();

  constructor() {
    super();
    // Initialize default plans
    defaultPlans.forEach((plan) => {
      this.plans.set(plan.id, plan);
    });
  }

  /**
   * Subscribe user to plan
   */
  subscribeToPlan(
    userId: string,
    planId: string,
    paymentMethod: string,
    billingCycle: "monthly" | "yearly" = "monthly"
  ): UserSubscription {
    const plan = this.plans.get(planId);
    if (!plan) {
      throw new Error("Plan not found");
    }

    const now = new Date();
    const endDate = new Date(now);
    if (billingCycle === "monthly") {
      endDate.setMonth(endDate.getMonth() + 1);
    } else {
      endDate.setFullYear(endDate.getFullYear() + 1);
    }

    const subscription: UserSubscription = {
      userId,
      planId,
      status: "active",
      startDate: now,
      endDate,
      renewalDate: new Date(endDate),
      autoRenew: true,
      paymentMethod,
    };

    this.subscriptions.set(userId, subscription);

    // Log revenue
    this.logRevenue(userId, "subscription", plan.price, plan.currency, `Subscription to ${plan.name}`);

    this.emit("subscriptionCreated", { userId, subscription });
    return subscription;
  }

  /**
   * Cancel subscription
   */
  cancelSubscription(userId: string): boolean {
    const subscription = this.subscriptions.get(userId);
    if (!subscription) {
      return false;
    }

    subscription.status = "cancelled";
    subscription.autoRenew = false;

    this.emit("subscriptionCancelled", { userId, subscription });
    return true;
  }

  /**
   * Upgrade subscription
   */
  upgradeSubscription(userId: string, newPlanId: string): UserSubscription | null {
    const currentSubscription = this.subscriptions.get(userId);
    if (!currentSubscription) {
      return null;
    }

    const newPlan = this.plans.get(newPlanId);
    if (!newPlan) {
      return null;
    }

    const currentPlan = this.plans.get(currentSubscription.planId);
    if (!currentPlan) {
      return null;
    }

    // Calculate pro-rata credit
    const now = new Date();
    const daysRemaining =
      (currentSubscription.endDate.getTime() - now.getTime()) / (1000 * 60 * 60 * 24);
    const dailyRate = currentPlan.price / 30;
    const credit = dailyRate * daysRemaining;

    currentSubscription.planId = newPlanId;
    currentSubscription.status = "active";

    // Log revenue (difference)
    const priceDifference = newPlan.price - currentPlan.price;
    if (priceDifference > 0) {
      this.logRevenue(
        userId,
        "subscription",
        priceDifference,
        newPlan.currency,
        `Upgrade to ${newPlan.name}`
      );
    }

    this.emit("subscriptionUpgraded", { userId, subscription: currentSubscription });
    return currentSubscription;
  }

  /**
   * Get user subscription
   */
  getUserSubscription(userId: string): UserSubscription | undefined {
    return this.subscriptions.get(userId);
  }

  /**
   * Get plan
   */
  getPlan(planId: string): SubscriptionPlan | undefined {
    return this.plans.get(planId);
  }

  /**
   * List all plans
   */
  listPlans(): SubscriptionPlan[] {
    return Array.from(this.plans.values());
  }

  /**
   * Create marketplace item
   */
  createMarketplaceItem(
    creatorId: string,
    item: Omit<CreatorMarketplaceItem, "id" | "downloads" | "createdAt" | "updatedAt">
  ): CreatorMarketplaceItem {
    const newItem: CreatorMarketplaceItem = {
      ...item,
      id: `item_${Date.now()}`,
      downloads: 0,
      createdAt: new Date(),
      updatedAt: new Date(),
    };

    this.marketplaceItems.set(newItem.id, newItem);
    this.emit("marketplaceItemCreated", newItem);
    return newItem;
  }

  /**
   * Purchase marketplace item
   */
  purchaseMarketplaceItem(userId: string, itemId: string): boolean {
    const item = this.marketplaceItems.get(itemId);
    if (!item) {
      return false;
    }

    item.downloads++;
    item.updatedAt = new Date();

    // Log revenue
    this.logRevenue(
      item.creatorId,
      `${item.type}_sale`,
      item.price,
      item.currency,
      `${item.type} sale: ${item.name}`
    );

    this.emit("marketplaceItemPurchased", { userId, itemId, item });
    return true;
  }

  /**
   * Get marketplace items by creator
   */
  getCreatorMarketplaceItems(creatorId: string): CreatorMarketplaceItem[] {
    return Array.from(this.marketplaceItems.values()).filter(
      (item) => item.creatorId === creatorId
    );
  }

  /**
   * Search marketplace
   */
  searchMarketplace(query: string, type?: string): CreatorMarketplaceItem[] {
    return Array.from(this.marketplaceItems.values()).filter((item) => {
      const matchesQuery =
        item.name.toLowerCase().includes(query.toLowerCase()) ||
        item.description.toLowerCase().includes(query.toLowerCase()) ||
        item.tags.some((tag) => tag.toLowerCase().includes(query.toLowerCase()));

      const matchesType = !type || item.type === type;

      return matchesQuery && matchesType;
    });
  }

  /**
   * Log revenue
   */
  private logRevenue(
    userId: string,
    type: "subscription" | "template_sale" | "preset_sale" | "affiliate",
    amount: number,
    currency: string,
    description: string
  ): void {
    const revenue: Revenue = {
      id: `rev_${Date.now()}`,
      userId,
      type,
      amount,
      currency,
      date: new Date(),
      description,
    };

    const userRevenues = this.revenues.get(userId) || [];
    userRevenues.push(revenue);
    this.revenues.set(userId, userRevenues);

    this.emit("revenueLogged", revenue);
  }

  /**
   * Get user revenue
   */
  getUserRevenue(userId: string): Revenue[] {
    return this.revenues.get(userId) || [];
  }

  /**
   * Get total revenue
   */
  getTotalRevenue(userId: string): number {
    const revenues = this.revenues.get(userId) || [];
    return revenues.reduce((sum, rev) => sum + rev.amount, 0);
  }

  /**
   * Create affiliate program
   */
  createAffiliateProgram(creatorId: string, commissionRate: number = 10): AffiliateProgram {
    const program: AffiliateProgram = {
      id: `aff_${Date.now()}`,
      creatorId,
      status: "pending",
      commissionRate,
      totalEarnings: 0,
      totalReferrals: 0,
      referralLink: `https://nexar.app/ref/${creatorId}`,
      joinDate: new Date(),
    };

    this.affiliatePrograms.set(creatorId, program);
    this.emit("affiliateProgramCreated", program);
    return program;
  }

  /**
   * Get affiliate program
   */
  getAffiliateProgram(creatorId: string): AffiliateProgram | undefined {
    return this.affiliatePrograms.get(creatorId);
  }

  /**
   * Record affiliate referral
   */
  recordAffiliateReferral(creatorId: string, referralAmount: number): boolean {
    const program = this.affiliatePrograms.get(creatorId);
    if (!program) {
      return false;
    }

    const commission = (referralAmount * program.commissionRate) / 100;
    program.totalEarnings += commission;
    program.totalReferrals++;

    this.logRevenue(
      creatorId,
      "affiliate",
      commission,
      "USD",
      `Affiliate commission (${program.commissionRate}%)`
    );

    this.emit("affiliateReferralRecorded", { creatorId, program, commission });
    return true;
  }

  /**
   * Check subscription status
   */
  checkSubscriptionStatus(userId: string): "active" | "expired" | "none" {
    const subscription = this.subscriptions.get(userId);
    if (!subscription) {
      return "none";
    }

    if (subscription.status !== "active") {
      return "expired";
    }

    if (new Date() > subscription.endDate) {
      subscription.status = "expired";
      return "expired";
    }

    return "active";
  }

  /**
   * Get user plan features
   */
  getUserPlanFeatures(userId: string): string[] {
    const subscription = this.subscriptions.get(userId);
    if (!subscription) {
      return this.plans.get("free")?.features || [];
    }

    const plan = this.plans.get(subscription.planId);
    return plan?.features || [];
  }
}

export const monetizationService = new MonetizationService();
