/**
 * FirebaseService - Firebase Firestore integration
 */

export interface FirebaseConfig {
  apiKey: string;
  authDomain: string;
  projectId: string;
  storageBucket: string;
  messagingSenderId: string;
  appId: string;
}

export interface UserSession {
  id: string;
  userId: string;
  recordingType: string;
  duration: number;
  fileSize: number;
  timestamp: number;
  completed: boolean;
  metadata: Record<string, any>;
}

export interface UserAnalytics {
  userId: string;
  totalSessions: number;
  totalRecordingTime: number;
  totalStorageUsed: number;
  lastUpdated: number;
  subscriptionTier: "free" | "pro" | "premium";
}

export interface FirebaseUser {
  id: string;
  email: string;
  displayName: string;
  createdAt: number;
  lastLogin: number;
  subscriptionTier: "free" | "pro" | "premium";
  licenseKey?: string;
}

class FirebaseServiceClass {
  private config: FirebaseConfig | null = null;
  private isInitialized = false;
  private listeners: Map<string, Function[]> = new Map();
  private mockDatabase: Map<string, any> = new Map();

  async initialize(config: FirebaseConfig): Promise<void> {
    try {
      this.config = config;
      // Simulate Firebase initialization
      await new Promise((resolve) => setTimeout(resolve, 500));
      this.isInitialized = true;
      this.emit("initialized", {});
    } catch (error) {
      this.emit("initializationError", error);
      throw error;
    }
  }

  async saveSession(session: UserSession): Promise<string> {
    if (!this.isInitialized) {
      throw new Error("Firebase not initialized");
    }

    try {
      const sessionId = `session_${Date.now()}`;
      const docRef = `users/${session.userId}/sessions/${sessionId}`;
      this.mockDatabase.set(docRef, session);

      this.emit("sessionSaved", { sessionId, session });
      return sessionId;
    } catch (error) {
      this.emit("sessionSaveError", error);
      throw error;
    }
  }

  async getSessions(userId: string): Promise<UserSession[]> {
    if (!this.isInitialized) {
      throw new Error("Firebase not initialized");
    }

    try {
      const sessions: UserSession[] = [];
      const prefix = `users/${userId}/sessions/`;

      this.mockDatabase.forEach((value, key) => {
        if (key.startsWith(prefix)) {
          sessions.push(value);
        }
      });

      return sessions.sort((a, b) => b.timestamp - a.timestamp);
    } catch (error) {
      this.emit("sessionsRetrievalError", error);
      throw error;
    }
  }

  async saveAnalytics(analytics: UserAnalytics): Promise<void> {
    if (!this.isInitialized) {
      throw new Error("Firebase not initialized");
    }

    try {
      const docRef = `users/${analytics.userId}/analytics`;
      this.mockDatabase.set(docRef, analytics);
      this.emit("analyticsSaved", { analytics });
    } catch (error) {
      this.emit("analyticsSaveError", error);
      throw error;
    }
  }

  async getAnalytics(userId: string): Promise<UserAnalytics | null> {
    if (!this.isInitialized) {
      throw new Error("Firebase not initialized");
    }

    try {
      const docRef = `users/${userId}/analytics`;
      const analytics = this.mockDatabase.get(docRef);
      return analytics || null;
    } catch (error) {
      this.emit("analyticsRetrievalError", error);
      throw error;
    }
  }

  async createUser(user: FirebaseUser): Promise<string> {
    if (!this.isInitialized) {
      throw new Error("Firebase not initialized");
    }

    try {
      const userId = `user_${Date.now()}`;
      const docRef = `users/${userId}`;
      this.mockDatabase.set(docRef, { ...user, id: userId });

      this.emit("userCreated", { userId, user });
      return userId;
    } catch (error) {
      this.emit("userCreationError", error);
      throw error;
    }
  }

  async getUser(userId: string): Promise<FirebaseUser | null> {
    if (!this.isInitialized) {
      throw new Error("Firebase not initialized");
    }

    try {
      const docRef = `users/${userId}`;
      const user = this.mockDatabase.get(docRef);
      return user || null;
    } catch (error) {
      this.emit("userRetrievalError", error);
      throw error;
    }
  }

  async updateUserSubscription(
    userId: string,
    tier: "free" | "pro" | "premium"
  ): Promise<void> {
    if (!this.isInitialized) {
      throw new Error("Firebase not initialized");
    }

    try {
      const docRef = `users/${userId}`;
      const user = this.mockDatabase.get(docRef);
      if (user) {
        user.subscriptionTier = tier;
        this.mockDatabase.set(docRef, user);
        this.emit("subscriptionUpdated", { userId, tier });
      }
    } catch (error) {
      this.emit("subscriptionUpdateError", error);
      throw error;
    }
  }

  async generateLicenseKey(userId: string): Promise<string> {
    if (!this.isInitialized) {
      throw new Error("Firebase not initialized");
    }

    try {
      const licenseKey = this.generateKey();
      const docRef = `licenses/${licenseKey}`;
      this.mockDatabase.set(docRef, {
        userId,
        createdAt: Date.now(),
        activated: false,
        expiresAt: Date.now() + 365 * 24 * 60 * 60 * 1000, // 1 year
      });

      // Update user with license key
      const userRef = `users/${userId}`;
      const user = this.mockDatabase.get(userRef);
      if (user) {
        user.licenseKey = licenseKey;
        this.mockDatabase.set(userRef, user);
      }

      this.emit("licenseKeyGenerated", { userId, licenseKey });
      return licenseKey;
    } catch (error) {
      this.emit("licenseKeyGenerationError", error);
      throw error;
    }
  }

  async validateLicenseKey(licenseKey: string): Promise<boolean> {
    if (!this.isInitialized) {
      throw new Error("Firebase not initialized");
    }

    try {
      const docRef = `licenses/${licenseKey}`;
      const license = this.mockDatabase.get(docRef);

      if (!license) return false;
      if (license.expiresAt < Date.now()) return false;

      return true;
    } catch (error) {
      this.emit("licenseValidationError", error);
      throw error;
    }
  }

  async activateLicenseKey(licenseKey: string): Promise<void> {
    if (!this.isInitialized) {
      throw new Error("Firebase not initialized");
    }

    try {
      const docRef = `licenses/${licenseKey}`;
      const license = this.mockDatabase.get(docRef);
      if (license) {
        license.activated = true;
        license.activatedAt = Date.now();
        this.mockDatabase.set(docRef, license);
        this.emit("licenseKeyActivated", { licenseKey });
      }
    } catch (error) {
      this.emit("licenseActivationError", error);
      throw error;
    }
  }

  private generateKey(): string {
    const chars = "ABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789";
    let key = "";
    for (let i = 0; i < 24; i++) {
      if (i > 0 && i % 6 === 0) key += "-";
      key += chars.charAt(Math.floor(Math.random() * chars.length));
    }
    return key;
  }

  isInitialized_(): boolean {
    return this.isInitialized;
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

export const FirebaseService = new FirebaseServiceClass();
