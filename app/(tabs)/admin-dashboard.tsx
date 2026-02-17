import { ScrollView, Text, View, Pressable } from "react-native";
import { ScreenContainer } from "@/components/screen-container";
import { useLanguage } from "@/lib/language-context";
import { useState } from "react";
import { AdminDashboardService } from "@/lib/services/admin-dashboard-service";

export default function AdminDashboardScreen() {
  const { t, language } = useLanguage();
  const [activeTab, setActiveTab] = useState<"overview" | "users" | "subscriptions" | "reports">(
    "overview"
  );

  const dashboard = AdminDashboardService.getDashboardOverview();
  const userManagement = AdminDashboardService.getUserManagementData();
  const subscriptions = AdminDashboardService.getSubscriptionManagement();
  const reports = AdminDashboardService.getReports();

  return (
    <ScreenContainer className={`flex-1 ${language === "ar" ? "flex-row-reverse" : ""}`}>
      {/* Tabs */}
      <View className="flex-row gap-2 bg-surface border-b border-border p-3">
        {["overview", "users", "subscriptions", "reports"].map((tab) => (
          <Pressable
            key={tab}
            onPress={() => setActiveTab(tab as any)}
            className={`flex-1 py-2 px-2 rounded-md ${
              activeTab === tab ? "bg-primary" : "bg-background"
            }`}
          >
            <Text
              className={`text-xs font-semibold text-center ${
                activeTab === tab ? "text-background" : "text-foreground"
              }`}
            >
              {tab === "overview" && "Overview"}
              {tab === "users" && "Users"}
              {tab === "subscriptions" && "Subs"}
              {tab === "reports" && "Reports"}
            </Text>
          </Pressable>
        ))}
      </View>

      <ScrollView contentContainerStyle={{ flexGrow: 1 }} className="p-4">
        {/* Overview Tab */}
        {activeTab === "overview" && (
          <View className="gap-4">
            {/* User Stats */}
            <View className="gap-2">
              <Text className="text-lg font-semibold text-foreground">User Statistics</Text>
              <View className="grid grid-cols-2 gap-2">
                <View className="bg-primary/10 rounded-xl p-3 border border-primary">
                  <Text className="text-xs text-primary font-semibold">Total Users</Text>
                  <Text className="text-2xl font-bold text-primary">
                    {dashboard.users.totalUsers.toLocaleString()}
                  </Text>
                </View>
                <View className="bg-success/10 rounded-xl p-3 border border-success">
                  <Text className="text-xs text-success font-semibold">Active Users</Text>
                  <Text className="text-2xl font-bold text-success">
                    {dashboard.users.activeUsers.toLocaleString()}
                  </Text>
                </View>
                <View className="bg-warning/10 rounded-xl p-3 border border-warning">
                  <Text className="text-xs text-warning font-semibold">New Today</Text>
                  <Text className="text-2xl font-bold text-warning">
                    {dashboard.users.newUsersToday}
                  </Text>
                </View>
                <View className="bg-error/10 rounded-xl p-3 border border-error">
                  <Text className="text-xs text-error font-semibold">Churned</Text>
                  <Text className="text-2xl font-bold text-error">
                    {dashboard.users.churnedUsers}
                  </Text>
                </View>
              </View>
            </View>

            {/* Revenue Stats */}
            <View className="gap-2">
              <Text className="text-lg font-semibold text-foreground">Revenue</Text>
              <View className="bg-surface rounded-2xl p-4 border border-border gap-3">
                <View className="flex-row items-center justify-between">
                  <Text className="text-sm text-muted">Total Revenue</Text>
                  <Text className="text-xl font-bold text-primary">
                    ${dashboard.revenue.totalRevenue.toLocaleString()}
                  </Text>
                </View>
                <View className="flex-row items-center justify-between">
                  <Text className="text-sm text-muted">This Month</Text>
                  <Text className="text-xl font-bold text-success">
                    ${dashboard.revenue.revenueThisMonth.toLocaleString()}
                  </Text>
                </View>
                <View className="flex-row items-center justify-between">
                  <Text className="text-sm text-muted">Refund Rate</Text>
                  <Text className="text-xl font-bold text-warning">
                    {dashboard.revenue.refundRate}%
                  </Text>
                </View>
              </View>
            </View>

            {/* Subscription Stats */}
            <View className="gap-2">
              <Text className="text-lg font-semibold text-foreground">Subscriptions</Text>
              <View className="bg-surface rounded-2xl p-4 border border-border gap-3">
                <View className="flex-row items-center justify-between">
                  <Text className="text-sm text-muted">Active Subscriptions</Text>
                  <Text className="text-xl font-bold text-primary">
                    {dashboard.subscriptions.totalActiveSubscriptions}
                  </Text>
                </View>
                <View className="flex-row items-center justify-between">
                  <Text className="text-sm text-muted">MRR</Text>
                  <Text className="text-xl font-bold text-success">
                    ${dashboard.subscriptions.monthlyRecurringRevenue.toLocaleString()}
                  </Text>
                </View>
                <View className="flex-row items-center justify-between">
                  <Text className="text-sm text-muted">Churn Rate</Text>
                  <Text className="text-xl font-bold text-warning">
                    {dashboard.subscriptions.churnRate}%
                  </Text>
                </View>
              </View>
            </View>

            {/* System Health */}
            <View className="gap-2">
              <Text className="text-lg font-semibold text-foreground">System Health</Text>
              <View className="bg-surface rounded-2xl p-4 border border-border gap-3">
                <View className="flex-row items-center justify-between">
                  <Text className="text-sm text-muted">Server Status</Text>
                  <View className="bg-success/20 px-2 py-1 rounded">
                    <Text className="text-xs text-success font-semibold">Healthy</Text>
                  </View>
                </View>
                <View className="flex-row items-center justify-between">
                  <Text className="text-sm text-muted">API Response Time</Text>
                  <Text className="text-sm font-semibold text-foreground">
                    {dashboard.health.apiResponseTime}ms
                  </Text>
                </View>
                <View className="flex-row items-center justify-between">
                  <Text className="text-sm text-muted">Uptime</Text>
                  <Text className="text-sm font-semibold text-success">
                    {dashboard.health.uptime}%
                  </Text>
                </View>
              </View>
            </View>
          </View>
        )}

        {/* Users Tab */}
        {activeTab === "users" && (
          <View className="gap-4">
            <Text className="text-lg font-semibold text-foreground">
              User Management ({userManagement.totalPages} pages)
            </Text>
            {userManagement.users.map((user) => (
              <View
                key={user.id}
                className="bg-surface rounded-2xl p-4 border border-border gap-2"
              >
                <View className="flex-row items-center justify-between">
                  <View className="flex-1">
                    <Text className="text-base font-semibold text-foreground">
                      {user.name}
                    </Text>
                    <Text className="text-sm text-muted">{user.email}</Text>
                  </View>
                  <View
                    className={`px-2 py-1 rounded ${
                      user.status === "active"
                        ? "bg-success/20"
                        : "bg-muted/20"
                    }`}
                  >
                    <Text
                      className={`text-xs font-semibold capitalize ${
                        user.status === "active"
                          ? "text-success"
                          : "text-muted"
                      }`}
                    >
                      {user.status}
                    </Text>
                  </View>
                </View>
                <View className="flex-row items-center justify-between text-sm">
                  <Text className="text-muted">
                    {user.subscription.toUpperCase()}
                  </Text>
                  <Text className="font-semibold text-foreground">
                    ${user.totalSpent}
                  </Text>
                </View>
              </View>
            ))}
          </View>
        )}

        {/* Subscriptions Tab */}
        {activeTab === "subscriptions" && (
          <View className="gap-4">
            <Text className="text-lg font-semibold text-foreground">
              Subscriptions
            </Text>
            <View className="bg-surface rounded-2xl p-4 border border-border gap-3">
              <View className="flex-row items-center justify-between">
                <Text className="text-sm text-muted">Total Active</Text>
                <Text className="text-xl font-bold text-primary">
                  {subscriptions.stats.totalActive}
                </Text>
              </View>
              <View className="flex-row items-center justify-between">
                <Text className="text-sm text-muted">Pending Renewal</Text>
                <Text className="text-xl font-bold text-warning">
                  {subscriptions.stats.pendingRenewal}
                </Text>
              </View>
              <View className="flex-row items-center justify-between">
                <Text className="text-sm text-muted">Expiring Soon</Text>
                <Text className="text-xl font-bold text-error">
                  {subscriptions.stats.expiringSoon}
                </Text>
              </View>
            </View>

            {subscriptions.subscriptions.map((sub) => (
              <View
                key={sub.id}
                className="bg-surface rounded-2xl p-4 border border-border gap-2"
              >
                <View className="flex-row items-center justify-between">
                  <Text className="text-base font-semibold text-foreground">
                    {sub.planName}
                  </Text>
                  <View className="bg-success/20 px-2 py-1 rounded">
                    <Text className="text-xs text-success font-semibold">
                      {sub.status}
                    </Text>
                  </View>
                </View>
                <View className="flex-row items-center justify-between text-sm">
                  <Text className="text-muted">
                    Renews {new Date(sub.nextBillingDate).toLocaleDateString()}
                  </Text>
                  <Text className="font-semibold text-foreground">
                    ${sub.price}/{sub.billingCycle}
                  </Text>
                </View>
              </View>
            ))}
          </View>
        )}

        {/* Reports Tab */}
        {activeTab === "reports" && (
          <View className="gap-4">
            <Text className="text-lg font-semibold text-foreground">
              Reports & Issues
            </Text>

            {reports.userReports.length > 0 && (
              <View className="gap-2">
                <Text className="text-base font-semibold text-foreground">
                  User Reports ({reports.userReports.length})
                </Text>
                {reports.userReports.map((report) => (
                  <View
                    key={report.id}
                    className="bg-surface rounded-2xl p-4 border border-border gap-2"
                  >
                    <Text className="text-base font-semibold text-foreground">
                      {report.reason}
                    </Text>
                    <View className="flex-row items-center justify-between">
                      <Text className="text-sm text-muted">
                        Reported {new Date(report.createdAt).toLocaleDateString()}
                      </Text>
                      <View className="bg-warning/20 px-2 py-1 rounded">
                        <Text className="text-xs text-warning font-semibold">
                          {report.status}
                        </Text>
                      </View>
                    </View>
                  </View>
                ))}
              </View>
            )}

            {reports.bugReports.length > 0 && (
              <View className="gap-2">
                <Text className="text-base font-semibold text-foreground">
                  Bug Reports ({reports.bugReports.length})
                </Text>
                {reports.bugReports.map((report) => (
                  <View
                    key={report.id}
                    className="bg-surface rounded-2xl p-4 border border-border gap-2"
                  >
                    <Text className="text-base font-semibold text-foreground">
                      {report.description}
                    </Text>
                    <View className="flex-row items-center justify-between">
                      <View className="flex-row gap-2">
                        <View
                          className={`px-2 py-1 rounded ${
                            report.priority === "high"
                              ? "bg-error/20"
                              : "bg-warning/20"
                          }`}
                        >
                          <Text
                            className={`text-xs font-semibold capitalize ${
                              report.priority === "high"
                                ? "text-error"
                                : "text-warning"
                            }`}
                          >
                            {report.priority}
                          </Text>
                        </View>
                        <View className="bg-primary/20 px-2 py-1 rounded">
                          <Text className="text-xs text-primary font-semibold">
                            {report.status}
                          </Text>
                        </View>
                      </View>
                      <Text className="text-xs text-muted">
                        {new Date(report.createdAt).toLocaleDateString()}
                      </Text>
                    </View>
                  </View>
                ))}
              </View>
            )}
          </View>
        )}
      </ScrollView>
    </ScreenContainer>
  );
}
