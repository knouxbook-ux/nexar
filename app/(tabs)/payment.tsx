import { ScrollView, Text, View, Pressable, TextInput, ActivityIndicator } from "react-native";
import { ScreenContainer } from "@/components/screen-container";
import { useLanguage } from "@/lib/language-context";
import { useState } from "react";
import { PaymentService } from "@/lib/services/payment-service";

export default function PaymentScreen() {
  const { t, language } = useLanguage();
  const [activeTab, setActiveTab] = useState<"methods" | "history" | "invoices">("methods");
  const [isLoading, setIsLoading] = useState(false);
  const [cardNumber, setCardNumber] = useState("");
  const [cardHolder, setCardHolder] = useState("");
  const [expiryDate, setExpiryDate] = useState("");
  const [cvv, setCvv] = useState("");

  const paymentMethods = PaymentService.getPaymentMethods("user_123");
  const transactions = PaymentService.getTransactionHistory("user_123", 10);
  const invoices = PaymentService.getInvoices("user_123");
  const stats = PaymentService.getPaymentStats("user_123");

  const handleAddPaymentMethod = async () => {
    if (!cardNumber || !cardHolder || !expiryDate || !cvv) {
      alert("Please fill in all fields");
      return;
    }

    setIsLoading(true);
    try {
      const [month, year] = expiryDate.split("/");
      PaymentService.addPaymentMethod("user_123", "stripe", "card", {
        lastFour: cardNumber.slice(-4),
        expiryMonth: parseInt(month),
        expiryYear: parseInt(year),
      });

      alert("Payment method added successfully!");
      setCardNumber("");
      setCardHolder("");
      setExpiryDate("");
      setCvv("");
    } catch (error) {
      console.error("Error adding payment method:", error);
      alert("Failed to add payment method");
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <ScreenContainer className={`flex-1 ${language === "ar" ? "flex-row-reverse" : ""}`}>
      <ScrollView contentContainerStyle={{ flexGrow: 1 }} className="p-4">
        <View className="gap-6">
          {/* Header */}
          <View className="gap-2">
            <Text className="text-3xl font-bold text-foreground">
              Billing & Payments
            </Text>
            <Text className="text-sm text-muted">
              Manage your payment methods and view your billing history
            </Text>
          </View>

          {/* Payment Stats */}
          <View className="grid grid-cols-2 gap-3">
            <View className="bg-primary/10 rounded-2xl p-4 border border-primary gap-2">
              <Text className="text-xs text-primary font-semibold">Total Spent</Text>
              <Text className="text-2xl font-bold text-primary">
                ${stats.totalSpent.toFixed(2)}
              </Text>
            </View>
            <View className="bg-success/10 rounded-2xl p-4 border border-success gap-2">
              <Text className="text-xs text-success font-semibold">Success Rate</Text>
              <Text className="text-2xl font-bold text-success">
                {stats.successRate.toFixed(0)}%
              </Text>
            </View>
          </View>

          {/* Tabs */}
          <View className="flex-row gap-2 bg-surface rounded-lg p-1 border border-border">
            {["methods", "history", "invoices"].map((tab) => (
              <Pressable
                key={tab}
                onPress={() => setActiveTab(tab as any)}
                className={`flex-1 py-2 px-3 rounded-md ${
                  activeTab === tab
                    ? "bg-primary"
                    : "bg-transparent"
                }`}
              >
                <Text
                  className={`text-sm font-semibold text-center ${
                    activeTab === tab ? "text-background" : "text-foreground"
                  }`}
                >
                  {tab === "methods" && "Methods"}
                  {tab === "history" && "History"}
                  {tab === "invoices" && "Invoices"}
                </Text>
              </Pressable>
            ))}
          </View>

          {/* Payment Methods Tab */}
          {activeTab === "methods" && (
            <View className="gap-4">
              {/* Add New Method */}
              <View className="bg-surface rounded-2xl p-4 border border-border gap-3">
                <Text className="text-lg font-semibold text-foreground">
                  Add Payment Method
                </Text>

                <TextInput
                  placeholder="Card Number"
                  value={cardNumber}
                  onChangeText={setCardNumber}
                  keyboardType="numeric"
                  maxLength={16}
                  className="bg-background rounded-lg p-3 text-foreground border border-border"
                  placeholderTextColor="#999"
                />

                <TextInput
                  placeholder="Card Holder Name"
                  value={cardHolder}
                  onChangeText={setCardHolder}
                  className="bg-background rounded-lg p-3 text-foreground border border-border"
                  placeholderTextColor="#999"
                />

                <View className="flex-row gap-2">
                  <TextInput
                    placeholder="MM/YY"
                    value={expiryDate}
                    onChangeText={setExpiryDate}
                    className="flex-1 bg-background rounded-lg p-3 text-foreground border border-border"
                    placeholderTextColor="#999"
                  />
                  <TextInput
                    placeholder="CVV"
                    value={cvv}
                    onChangeText={setCvv}
                    keyboardType="numeric"
                    maxLength={3}
                    secureTextEntry
                    className="flex-1 bg-background rounded-lg p-3 text-foreground border border-border"
                    placeholderTextColor="#999"
                  />
                </View>

                <Pressable
                  onPress={handleAddPaymentMethod}
                  disabled={isLoading}
                  className={`py-3 rounded-lg items-center ${
                    isLoading ? "bg-gray-400" : "bg-primary"
                  }`}
                >
                  {isLoading ? (
                    <ActivityIndicator color="#fff" />
                  ) : (
                    <Text className="text-base font-semibold text-background">
                      Add Payment Method
                    </Text>
                  )}
                </Pressable>
              </View>

              {/* Saved Methods */}
              {paymentMethods.length > 0 && (
                <View className="bg-surface rounded-2xl p-4 border border-border gap-3">
                  <Text className="text-lg font-semibold text-foreground">
                    Saved Payment Methods
                  </Text>
                  {paymentMethods.map((method) => (
                    <View
                      key={method.id}
                      className="bg-background rounded-lg p-3 border border-border flex-row items-center justify-between"
                    >
                      <View className="flex-1">
                        <Text className="text-base font-semibold text-foreground capitalize">
                          {method.provider} - {method.type}
                        </Text>
                        <Text className="text-sm text-muted">
                          •••• •••• •••• {method.lastFour}
                        </Text>
                        {method.expiryMonth && method.expiryYear && (
                          <Text className="text-xs text-muted">
                            Expires {method.expiryMonth}/{method.expiryYear}
                          </Text>
                        )}
                      </View>
                      {method.isDefault && (
                        <View className="bg-success/20 px-2 py-1 rounded">
                          <Text className="text-xs text-success font-semibold">
                            Default
                          </Text>
                        </View>
                      )}
                    </View>
                  ))}
                </View>
              )}
            </View>
          )}

          {/* Transaction History Tab */}
          {activeTab === "history" && (
            <View className="gap-3">
              <Text className="text-lg font-semibold text-foreground">
                Transaction History
              </Text>
              {transactions.map((transaction) => (
                <View
                  key={transaction.id}
                  className="bg-surface rounded-2xl p-4 border border-border"
                >
                  <View className="flex-row items-center justify-between mb-2">
                    <View className="flex-1">
                      <Text className="text-base font-semibold text-foreground">
                        {transaction.description}
                      </Text>
                      <Text className="text-sm text-muted">
                        {new Date(transaction.createdAt).toLocaleDateString()}
                      </Text>
                    </View>
                    <View className="items-end">
                      <Text className="text-lg font-bold text-primary">
                        ${transaction.amount.toFixed(2)}
                      </Text>
                      <View
                        className={`px-2 py-1 rounded ${
                          transaction.status === "completed"
                            ? "bg-success/20"
                            : transaction.status === "failed"
                            ? "bg-error/20"
                            : "bg-warning/20"
                        }`}
                      >
                        <Text
                          className={`text-xs font-semibold capitalize ${
                            transaction.status === "completed"
                              ? "text-success"
                              : transaction.status === "failed"
                              ? "text-error"
                              : "text-warning"
                          }`}
                        >
                          {transaction.status}
                        </Text>
                      </View>
                    </View>
                  </View>
                  <Text className="text-xs text-muted">
                    {transaction.provider.toUpperCase()} • {transaction.currency}
                  </Text>
                </View>
              ))}
            </View>
          )}

          {/* Invoices Tab */}
          {activeTab === "invoices" && (
            <View className="gap-3">
              <Text className="text-lg font-semibold text-foreground">
                Invoices ({invoices.length})
              </Text>
              {invoices.map((invoice) => (
                <View
                  key={invoice.id}
                  className="bg-surface rounded-2xl p-4 border border-border"
                >
                  <View className="flex-row items-center justify-between mb-3">
                    <View className="flex-1">
                      <Text className="text-base font-semibold text-foreground">
                        {invoice.invoiceNumber}
                      </Text>
                      <Text className="text-sm text-muted">
                        {new Date(invoice.issueDate).toLocaleDateString()}
                      </Text>
                    </View>
                    <View className="items-end">
                      <Text className="text-lg font-bold text-primary">
                        ${invoice.amount.toFixed(2)}
                      </Text>
                      <View className="bg-success/20 px-2 py-1 rounded mt-1">
                        <Text className="text-xs text-success font-semibold capitalize">
                          {invoice.status}
                        </Text>
                      </View>
                    </View>
                  </View>

                  <View className="border-t border-border pt-3">
                    {invoice.items.map((item, index) => (
                      <View key={index} className="flex-row justify-between mb-1">
                        <Text className="text-sm text-muted">{item.description}</Text>
                        <Text className="text-sm font-semibold text-foreground">
                          ${(item.unitPrice * item.quantity).toFixed(2)}
                        </Text>
                      </View>
                    ))}
                  </View>

                  <Pressable className="mt-3 bg-primary/10 rounded-lg p-2 items-center active:opacity-70">
                    <Text className="text-sm font-semibold text-primary">
                      Download PDF
                    </Text>
                  </Pressable>
                </View>
              ))}
            </View>
          )}
        </View>
      </ScrollView>
    </ScreenContainer>
  );
}
