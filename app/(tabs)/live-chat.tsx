import { ScrollView, Text, View, Pressable, TextInput, ActivityIndicator } from "react-native";
import { ScreenContainer } from "@/components/screen-container";
import { useLanguage } from "@/lib/language-context";
import { useState, useEffect } from "react";
import { LiveChatService } from "@/lib/services/live-chat-service";

export default function LiveChatScreen() {
  const { t, language } = useLanguage();
  const [activeTab, setActiveTab] = useState<"chat" | "knowledge" | "tickets">("chat");
  const [conversations, setConversations] = useState<any[]>([]);
  const [selectedConversation, setSelectedConversation] = useState<any>(null);
  const [newMessage, setNewMessage] = useState("");
  const [searchQuery, setSearchQuery] = useState("");
  const [knowledgeArticles, setKnowledgeArticles] = useState<any[]>([]);
  const [isLoading, setIsLoading] = useState(false);

  useEffect(() => {
    loadConversations();
  }, []);

  const loadConversations = () => {
    setIsLoading(true);
    try {
      const convs = LiveChatService.getUserConversations("user_123");
      setConversations(convs);
      if (convs.length > 0) {
        setSelectedConversation(convs[0]);
      }
    } catch (error) {
      console.error("Load conversations error:", error);
    } finally {
      setIsLoading(false);
    }
  };

  const handleStartConversation = () => {
    const conversation = LiveChatService.startConversation(
      "user_123",
      "Ahmed User",
      "Need help with recording",
      "technical_support",
      "medium"
    );
    setConversations([conversation, ...conversations]);
    setSelectedConversation(conversation);
  };

  const handleSendMessage = () => {
    if (!newMessage.trim() || !selectedConversation) return;

    LiveChatService.sendMessage(
      selectedConversation.id,
      "user_123",
      "Ahmed User",
      newMessage,
      "user"
    );

    setNewMessage("");
    loadConversations();
  };

  const handleSearch = () => {
    if (!searchQuery.trim()) {
      setKnowledgeArticles([]);
      return;
    }

    const results = LiveChatService.searchKnowledgeBase(searchQuery);
    setKnowledgeArticles(results);
  };

  return (
    <ScreenContainer className={`flex-1 ${language === "ar" ? "flex-row-reverse" : ""}`}>
      {/* Tabs */}
      <View className="flex-row gap-2 bg-surface border-b border-border p-3">
        {["chat", "knowledge", "tickets"].map((tab) => (
          <Pressable
            key={tab}
            onPress={() => setActiveTab(tab as any)}
            className={`flex-1 py-2 px-3 rounded-md ${
              activeTab === tab ? "bg-primary" : "bg-background"
            }`}
          >
            <Text
              className={`text-sm font-semibold text-center ${
                activeTab === tab ? "text-background" : "text-foreground"
              }`}
            >
              {tab === "chat" && "Chat"}
              {tab === "knowledge" && "Help"}
              {tab === "tickets" && "Tickets"}
            </Text>
          </Pressable>
        ))}
      </View>

      <ScrollView contentContainerStyle={{ flexGrow: 1 }} className="flex-1">
        {/* Chat Tab */}
        {activeTab === "chat" && (
          <View className="flex-1 p-4 gap-4">
            {/* Conversations List */}
            <View className="gap-2">
              <View className="flex-row items-center justify-between">
                <Text className="text-lg font-semibold text-foreground">
                  Conversations
                </Text>
                <Pressable
                  onPress={handleStartConversation}
                  className="bg-primary rounded-lg px-3 py-2"
                >
                  <Text className="text-sm font-semibold text-background">
                    New
                  </Text>
                </Pressable>
              </View>

              {isLoading ? (
                <ActivityIndicator size="large" color="#0a7ea4" />
              ) : conversations.length > 0 ? (
                conversations.map((conv) => (
                  <Pressable
                    key={conv.id}
                    onPress={() => setSelectedConversation(conv)}
                    className={`rounded-lg p-3 border ${
                      selectedConversation?.id === conv.id
                        ? "bg-primary/10 border-primary"
                        : "bg-surface border-border"
                    }`}
                  >
                    <View className="flex-row items-center justify-between mb-1">
                      <Text className="text-base font-semibold text-foreground">
                        {conv.subject}
                      </Text>
                      <View
                        className={`px-2 py-1 rounded text-xs font-semibold ${
                          conv.status === "resolved"
                            ? "bg-success/20 text-success"
                            : "bg-warning/20 text-warning"
                        }`}
                      >
                        <Text className={conv.status === "resolved" ? "text-success" : "text-warning"}>
                          {conv.status}
                        </Text>
                      </View>
                    </View>
                    <Text className="text-sm text-muted">
                      {conv.assignedAgentName || "Waiting for agent"}
                    </Text>
                  </Pressable>
                ))
              ) : (
                <Text className="text-center text-muted py-4">
                  No conversations yet
                </Text>
              )}
            </View>

            {/* Chat Messages */}
            {selectedConversation && (
              <View className="bg-surface rounded-2xl border border-border p-4 gap-3 flex-1">
                <Text className="text-lg font-semibold text-foreground">
                  {selectedConversation.subject}
                </Text>

                <View className="bg-background rounded-lg p-3 gap-2 flex-1">
                  {selectedConversation.messages.length > 0 ? (
                    selectedConversation.messages.map((msg: any) => (
                      <View
                        key={msg.id}
                        className={`p-2 rounded-lg ${
                          msg.senderType === "user"
                            ? "bg-primary/20 self-end"
                            : "bg-muted/20 self-start"
                        } max-w-xs`}
                      >
                        <Text className="text-xs text-muted mb-1">
                          {msg.senderName}
                        </Text>
                        <Text className="text-sm text-foreground">
                          {msg.content}
                        </Text>
                      </View>
                    ))
                  ) : (
                    <Text className="text-center text-muted py-4">
                      No messages yet
                    </Text>
                  )}
                </View>

                {/* Message Input */}
                <View className="flex-row gap-2">
                  <TextInput
                    placeholder="Type your message..."
                    value={newMessage}
                    onChangeText={setNewMessage}
                    multiline
                    className="flex-1 bg-background rounded-lg p-3 text-foreground border border-border"
                    placeholderTextColor="#999"
                  />
                  <Pressable
                    onPress={handleSendMessage}
                    className="bg-primary rounded-lg p-3 items-center justify-center"
                  >
                    <Text className="text-base font-semibold text-background">
                      Send
                    </Text>
                  </Pressable>
                </View>
              </View>
            )}
          </View>
        )}

        {/* Knowledge Base Tab */}
        {activeTab === "knowledge" && (
          <View className="p-4 gap-4">
            <View className="gap-2">
              <Text className="text-lg font-semibold text-foreground">
                Knowledge Base
              </Text>

              <View className="flex-row gap-2">
                <TextInput
                  placeholder="Search articles..."
                  value={searchQuery}
                  onChangeText={setSearchQuery}
                  className="flex-1 bg-surface rounded-lg p-3 text-foreground border border-border"
                  placeholderTextColor="#999"
                />
                <Pressable
                  onPress={handleSearch}
                  className="bg-primary rounded-lg px-4 items-center justify-center"
                >
                  <Text className="text-base font-semibold text-background">
                    Search
                  </Text>
                </Pressable>
              </View>
            </View>

            {knowledgeArticles.length > 0 ? (
              knowledgeArticles.map((article) => (
                <View
                  key={article.id}
                  className="bg-surface rounded-2xl p-4 border border-border gap-2"
                >
                  <Text className="text-base font-semibold text-foreground">
                    {article.title}
                  </Text>
                  <Text className="text-sm text-muted line-clamp-2">
                    {article.content}
                  </Text>
                  <View className="flex-row items-center justify-between pt-2 border-t border-border">
                    <View className="flex-row gap-2">
                      <Text className="text-xs text-success">
                        👍 {article.helpful}
                      </Text>
                      <Text className="text-xs text-error">
                        👎 {article.notHelpful}
                      </Text>
                    </View>
                    <Pressable className="bg-primary/10 rounded px-2 py-1">
                      <Text className="text-xs font-semibold text-primary">
                        Read More
                      </Text>
                    </Pressable>
                  </View>
                </View>
              ))
            ) : (
              <Text className="text-center text-muted py-8">
                {searchQuery ? "No articles found" : "Search for help articles"}
              </Text>
            )}
          </View>
        )}

        {/* Tickets Tab */}
        {activeTab === "tickets" && (
          <View className="p-4 gap-4">
            <Text className="text-lg font-semibold text-foreground">
              Support Tickets
            </Text>

            <View className="bg-surface rounded-2xl p-4 border border-border gap-3">
              <View className="flex-row items-center justify-between">
                <Text className="text-base font-semibold text-foreground">
                  Ticket #INV-20250217
                </Text>
                <View className="bg-success/20 px-2 py-1 rounded">
                  <Text className="text-xs text-success font-semibold">
                    Resolved
                  </Text>
                </View>
              </View>
              <Text className="text-sm text-muted">
                Recording stops unexpectedly
              </Text>
              <Text className="text-xs text-muted">
                Created 2 days ago • Resolved in 4 hours
              </Text>
            </View>

            <View className="bg-surface rounded-2xl p-4 border border-border gap-3">
              <View className="flex-row items-center justify-between">
                <Text className="text-base font-semibold text-foreground">
                  Ticket #INV-20250216
                </Text>
                <View className="bg-warning/20 px-2 py-1 rounded">
                  <Text className="text-xs text-warning font-semibold">
                    In Progress
                  </Text>
                </View>
              </View>
              <Text className="text-sm text-muted">
                Need help with subscription upgrade
              </Text>
              <Text className="text-xs text-muted">
                Created 1 day ago • Assigned to Ahmed Support
              </Text>
            </View>
          </View>
        )}
      </ScrollView>
    </ScreenContainer>
  );
}
