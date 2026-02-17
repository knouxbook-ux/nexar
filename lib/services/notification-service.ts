/**
 * NotificationService - Push notifications and local alerts
 * Handles recording status, uploads, and collaboration notifications
 */
import * as Notifications from "expo-notifications";

Notifications.setNotificationHandler({
  handleNotification: async () => ({
    shouldShowAlert: true,
    shouldPlaySound: true,
    shouldSetBadge: false,
    shouldShowBanner: true,
    shouldShowList: true,
  }),
});

class NotificationServiceClass {
  private expoPushToken: string | null = null;
  private notificationListener: any = null;
  private responseListener: any = null;
  private listeners: Map<string, Function[]> = new Map();

  async initialize(): Promise<void> {
    const { status: existingStatus } =
      await Notifications.getPermissionsAsync();
    let finalStatus = existingStatus;
    if (existingStatus !== "granted") {
      const { status } = await Notifications.requestPermissionsAsync();
      finalStatus = status;
    }
    if (finalStatus !== "granted") return;

    try {
      const token = await Notifications.getExpoPushTokenAsync();
      this.expoPushToken = token.data;
    } catch (error) {
      console.log("Failed to get push token:", error);
    }

    this.notificationListener =
      Notifications.addNotificationReceivedListener((notification) => {
        this.emit("notificationReceived", notification);
      });

    this.responseListener =
      Notifications.addNotificationResponseReceivedListener((response) => {
        this.emit("notificationResponse", response);
      });
  }

  async showRecordingNotification(opts: {
    title: string;
    body: string;
    sessionId: string;
  }): Promise<string> {
    return await Notifications.scheduleNotificationAsync({
      content: {
        title: opts.title,
        body: opts.body,
        data: { sessionId: opts.sessionId, type: "recording" },
        sound: "default",
        color: "#7C3AED",
      },
      trigger: null,
    });
  }

  async showCompletionNotification(opts: {
    title: string;
    body: string;
    sessionId: string;
  }): Promise<string> {
    return await Notifications.scheduleNotificationAsync({
      content: {
        title: opts.title,
        body: opts.body,
        data: { sessionId: opts.sessionId, type: "completion" },
        sound: "default",
      },
      trigger: null,
    });
  }

  async showUploadNotification(opts: {
    title: string;
    body: string;
    progress?: number;
  }): Promise<string> {
    return await Notifications.scheduleNotificationAsync({
      content: {
        title: opts.title,
        body: opts.body,
        data: { type: "upload", progress: opts.progress },
      },
      trigger: null,
    });
  }

  async cancelNotification(id: string): Promise<void> {
    await Notifications.cancelScheduledNotificationAsync(id);
  }

  async cancelAllNotifications(): Promise<void> {
    await Notifications.cancelAllScheduledNotificationsAsync();
  }

  async scheduleReminder(opts: {
    title: string;
    body: string;
    date: Date;
  }): Promise<string> {
    const secondsUntil = Math.floor(
      (opts.date.getTime() - Date.now()) / 1000
    );
    return await Notifications.scheduleNotificationAsync({
      content: { title: opts.title, body: opts.body },
      trigger: null,
    });
  }

  getExpoPushToken(): string | null {
    return this.expoPushToken;
  }

  cleanup(): void {
    if (this.notificationListener) this.notificationListener.remove();
    if (this.responseListener) this.responseListener.remove();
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

export const NotificationService = new NotificationServiceClass();
