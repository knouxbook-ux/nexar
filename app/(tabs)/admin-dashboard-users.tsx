/**
 * Admin Dashboard - Users Management
 * لوحة تحكم إدارة المستخدمين
 */

import React, { useState } from "react";
import { View, ScrollView, Text, StyleSheet, TouchableOpacity, FlatList } from "react-native";
import { useLanguage } from "@/lib/language-context";
import { useColors } from "@/hooks/use-colors";
import { MaterialIcons } from "@expo/vector-icons";

interface User {
  id: string;
  name: string;
  email: string;
  phone: string;
  subscriptionPlan: "free" | "pro" | "premium";
  joinDate: string;
  status: "active" | "inactive" | "suspended";
  totalRecordings: number;
  storageUsed: number;
}

const mockUsers: User[] = [
  {
    id: "1",
    name: "أحمد محمد",
    email: "ahmed@example.com",
    phone: "+971501234567",
    subscriptionPlan: "premium",
    joinDate: "2025-01-15",
    status: "active",
    totalRecordings: 145,
    storageUsed: 45.2,
  },
  {
    id: "2",
    name: "فاطمة علي",
    email: "fatima@example.com",
    phone: "+971502345678",
    subscriptionPlan: "pro",
    joinDate: "2025-02-01",
    status: "active",
    totalRecordings: 82,
    storageUsed: 28.5,
  },
  {
    id: "3",
    name: "محمود حسن",
    email: "mahmoud@example.com",
    phone: "+971503456789",
    subscriptionPlan: "free",
    joinDate: "2025-02-10",
    status: "active",
    totalRecordings: 12,
    storageUsed: 3.2,
  },
  {
    id: "4",
    name: "سارة إبراهيم",
    email: "sarah@example.com",
    phone: "+971504567890",
    subscriptionPlan: "premium",
    joinDate: "2025-01-20",
    status: "inactive",
    totalRecordings: 203,
    storageUsed: 67.8,
  },
  {
    id: "5",
    name: "عمر خالد",
    email: "omar@example.com",
    phone: "+971505678901",
    subscriptionPlan: "pro",
    joinDate: "2025-02-05",
    status: "active",
    totalRecordings: 95,
    storageUsed: 35.4,
  },
];

export default function AdminDashboardUsers() {
  const { t } = useLanguage();
  const colors = useColors();
  const textSecondary = colors.muted;
  const primaryForeground = colors.background;
  const cardBg = colors.background;
  const [selectedUser, setSelectedUser] = useState<User | null>(null);
  const [filterStatus, setFilterStatus] = useState<"all" | "active" | "inactive" | "suspended">("all");

  const filteredUsers = filterStatus === "all" 
    ? mockUsers 
    : mockUsers.filter(user => user.status === filterStatus);

  const getStatusColor = (status: string) => {
    switch (status) {
      case "active":
        return "#4CAF50";
      case "inactive":
        return "#FFC107";
      case "suspended":
        return "#F44336";
      default:
        return "#9E9E9E";
    }
  };

  const getStatusLabel = (status: string) => {
    switch (status) {
      case "active":
        return "نشط";
      case "inactive":
        return "غير نشط";
      case "suspended":
        return "معلق";
      default:
        return status;
    }
  };

  const getPlanColor = (plan: string) => {
    switch (plan) {
      case "premium":
        return "#FFD700";
      case "pro":
        return "#4A90E2";
      case "free":
        return "#9E9E9E";
      default:
        return "#9E9E9E";
    }
  };

  const renderUserCard = ({ item }: { item: User }) => (
    <TouchableOpacity
      style={[styles.userCard, { backgroundColor: cardBg, borderColor: colors.border }]}
      onPress={() => setSelectedUser(item)}
    >
      <View style={styles.userHeader}>
        <View style={styles.userInfo}>
          <Text style={[styles.userName, { color: colors.text }]}>{item.name}</Text>
          <Text style={[styles.userEmail, { color: textSecondary }]}>{item.email}</Text>
        </View>
        <View
          style={[
            styles.statusBadge,
            { backgroundColor: getStatusColor(item.status) },
          ]}
        >
          <Text style={styles.statusText}>{getStatusLabel(item.status)}</Text>
        </View>
      </View>

      <View style={styles.userDetails}>
        <View style={styles.detailItem}>
          <MaterialIcons name="videocam" size={16} color={textSecondary} />
          <Text style={[styles.detailText, { color: textSecondary }]}>
            {item.totalRecordings} تسجيل
          </Text>
        </View>
        <View style={styles.detailItem}>
          <MaterialIcons name="storage" size={16} color={textSecondary} />
          <Text style={[styles.detailText, { color: textSecondary }]}>
            {item.storageUsed} GB
          </Text>
        </View>
        <View
          style={[
            styles.planBadge,
            { backgroundColor: getPlanColor(item.subscriptionPlan) },
          ]}
        >
          <Text style={styles.planText}>{item.subscriptionPlan.toUpperCase()}</Text>
        </View>
      </View>
    </TouchableOpacity>
  );

  return (
    <ScrollView style={[styles.container, { backgroundColor: colors.background }]}>
      {/* Header */}
      <View style={styles.header}>
        <Text style={[styles.title, { color: colors.text }]}>إدارة المستخدمين</Text>
        <Text style={[styles.subtitle, { color: textSecondary }]}>
          إجمالي المستخدمين: {filteredUsers.length}
        </Text>
      </View>

      {/* Statistics */}
      <View style={styles.statsContainer}>
        <View style={[styles.statCard, { backgroundColor: cardBg }]}>
          <MaterialIcons name="people" size={24} color="#4CAF50" />
          <Text style={[styles.statValue, { color: colors.text }]}>
            {mockUsers.filter(u => u.status === "active").length}
          </Text>
          <Text style={[styles.statLabel, { color: textSecondary }]}>نشطون</Text>
        </View>
        <View style={[styles.statCard, { backgroundColor: cardBg }]}>
          <MaterialIcons name="storage" size={24} color="#4A90E2" />
          <Text style={[styles.statValue, { color: colors.text }]}>
            {(mockUsers.reduce((sum, u) => sum + u.storageUsed, 0) / 1024).toFixed(1)}
          </Text>
          <Text style={[styles.statLabel, { color: textSecondary }]}>TB</Text>
        </View>
        <View style={[styles.statCard, { backgroundColor: cardBg }]}>
          <MaterialIcons name="videocam" size={24} color="#FFD700" />
          <Text style={[styles.statValue, { color: colors.text }]}>
            {mockUsers.reduce((sum, u) => sum + u.totalRecordings, 0)}
          </Text>
          <Text style={[styles.statLabel, { color: textSecondary }]}>تسجيل</Text>
        </View>
      </View>

      {/* Filter Buttons */}
      <View style={styles.filterContainer}>
        {(["all", "active", "inactive", "suspended"] as const).map((status) => (
          <TouchableOpacity
            key={status}
            style={[
              styles.filterButton,
              {
                backgroundColor:
                  filterStatus === status ? colors.primary : cardBg,
                borderColor: colors.border,
              },
            ]}
            onPress={() => setFilterStatus(status)}
          >
            <Text
              style={[
                styles.filterText,
                {
                  color:
                    filterStatus === status
                      ? primaryForeground
                      : colors.text,
                },
              ]}
            >
              {status === "all"
                ? "الكل"
                : status === "active"
                ? "نشط"
                : status === "inactive"
                ? "غير نشط"
                : "معلق"}
            </Text>
          </TouchableOpacity>
        ))}
      </View>

      {/* Users List */}
      <FlatList
        data={filteredUsers}
        renderItem={renderUserCard}
        keyExtractor={(item) => item.id}
        scrollEnabled={false}
        contentContainerStyle={styles.listContainer}
      />

      {/* Selected User Details */}
      {selectedUser && (
        <View style={[styles.detailsPanel, { backgroundColor: cardBg }]}>
          <TouchableOpacity
            style={styles.closeButton}
            onPress={() => setSelectedUser(null)}
          >
            <MaterialIcons name="close" size={24} color={colors.text} />
          </TouchableOpacity>

          <Text style={[styles.detailsTitle, { color: colors.text }]}>
            تفاصيل المستخدم
          </Text>

          <View style={styles.detailRow}>
            <Text style={[styles.detailLabel, { color: textSecondary }]}>
              الاسم:
            </Text>
            <Text style={[styles.detailValue, { color: colors.text }]}>
              {selectedUser.name}
            </Text>
          </View>

          <View style={styles.detailRow}>
            <Text style={[styles.detailLabel, { color: textSecondary }]}>
              البريد الإلكتروني:
            </Text>
            <Text style={[styles.detailValue, { color: colors.text }]}>
              {selectedUser.email}
            </Text>
          </View>

          <View style={styles.detailRow}>
            <Text style={[styles.detailLabel, { color: textSecondary }]}>
              الهاتف:
            </Text>
            <Text style={[styles.detailValue, { color: colors.text }]}>
              {selectedUser.phone}
            </Text>
          </View>

          <View style={styles.detailRow}>
            <Text style={[styles.detailLabel, { color: textSecondary }]}>
              تاريخ الانضمام:
            </Text>
            <Text style={[styles.detailValue, { color: colors.text }]}>
              {selectedUser.joinDate}
            </Text>
          </View>

          <View style={styles.actionButtons}>
            <TouchableOpacity
              style={[styles.actionButton, { backgroundColor: "#4CAF50" }]}
            >
              <MaterialIcons name="check" size={20} color="white" />
              <Text style={styles.actionButtonText}>تفعيل</Text>
            </TouchableOpacity>
            <TouchableOpacity
              style={[styles.actionButton, { backgroundColor: "#F44336" }]}
            >
              <MaterialIcons name="block" size={20} color="white" />
              <Text style={styles.actionButtonText}>حظر</Text>
            </TouchableOpacity>
          </View>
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
  statsContainer: {
    flexDirection: "row",
    justifyContent: "space-between",
    marginBottom: 24,
    gap: 12,
  },
  statCard: {
    flex: 1,
    padding: 16,
    borderRadius: 12,
    alignItems: "center",
    gap: 8,
  },
  statValue: {
    fontSize: 20,
    fontWeight: "bold",
  },
  statLabel: {
    fontSize: 12,
  },
  filterContainer: {
    flexDirection: "row",
    marginBottom: 24,
    gap: 8,
  },
  filterButton: {
    paddingHorizontal: 16,
    paddingVertical: 8,
    borderRadius: 8,
    borderWidth: 1,
  },
  filterText: {
    fontSize: 12,
    fontWeight: "600",
  },
  listContainer: {
    gap: 12,
    marginBottom: 24,
  },
  userCard: {
    borderRadius: 12,
    padding: 16,
    borderWidth: 1,
  },
  userHeader: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    marginBottom: 12,
  },
  userInfo: {
    flex: 1,
  },
  userName: {
    fontSize: 16,
    fontWeight: "bold",
    marginBottom: 4,
  },
  userEmail: {
    fontSize: 12,
  },
  statusBadge: {
    paddingHorizontal: 12,
    paddingVertical: 6,
    borderRadius: 6,
  },
  statusText: {
    color: "white",
    fontSize: 12,
    fontWeight: "600",
  },
  userDetails: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    gap: 12,
  },
  detailItem: {
    flexDirection: "row",
    alignItems: "center",
    gap: 4,
  },
  detailText: {
    fontSize: 12,
  },
  planBadge: {
    paddingHorizontal: 10,
    paddingVertical: 4,
    borderRadius: 4,
  },
  planText: {
    color: "white",
    fontSize: 10,
    fontWeight: "bold",
  },
  detailsPanel: {
    borderRadius: 12,
    padding: 20,
    marginBottom: 24,
    position: "relative",
  },
  closeButton: {
    position: "absolute",
    top: 12,
    right: 12,
    padding: 8,
  },
  detailsTitle: {
    fontSize: 18,
    fontWeight: "bold",
    marginBottom: 16,
    marginTop: 8,
  },
  detailRow: {
    flexDirection: "row",
    justifyContent: "space-between",
    marginBottom: 12,
    paddingBottom: 12,
    borderBottomWidth: 1,
    borderBottomColor: "rgba(0,0,0,0.1)",
  },
  detailLabel: {
    fontSize: 14,
    fontWeight: "600",
  },
  detailValue: {
    fontSize: 14,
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
    color: "white",
    fontWeight: "600",
    fontSize: 14,
  },
});
