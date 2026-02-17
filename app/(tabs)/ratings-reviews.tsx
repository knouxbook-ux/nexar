import { ScrollView, Text, View, Pressable, TextInput, ActivityIndicator } from "react-native";
import { ScreenContainer } from "@/components/screen-container";
import { useLanguage } from "@/lib/language-context";
import { useState } from "react";
import { RatingsReviewsService } from "@/lib/services/ratings-reviews-service";

export default function RatingsReviewsScreen() {
  const { t, language } = useLanguage();
  const [selectedRating, setSelectedRating] = useState(0);
  const [reviewTitle, setReviewTitle] = useState("");
  const [reviewContent, setReviewContent] = useState("");
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [showReviewForm, setShowReviewForm] = useState(false);

  const stats = RatingsReviewsService.getRatingsStats();
  const reviews = RatingsReviewsService.getReviews("helpful", 10);

  const handleSubmitReview = async () => {
    if (selectedRating === 0 || !reviewTitle.trim() || !reviewContent.trim()) {
      alert("Please fill in all fields");
      return;
    }

    setIsSubmitting(true);
    try {
      RatingsReviewsService.submitReview({
        userId: "user_123",
        userName: "You",
        rating: selectedRating,
        title: reviewTitle,
        content: reviewContent,
        verified: true,
      });

      alert("Review submitted successfully!");
      setSelectedRating(0);
      setReviewTitle("");
      setReviewContent("");
      setShowReviewForm(false);
    } catch (error) {
      console.error("Review submission error:", error);
      alert("Failed to submit review");
    } finally {
      setIsSubmitting(false);
    }
  };

  const renderRatingBar = (stars: number, count: number) => {
    const percentage = (count / stats.totalReviews) * 100;
    return (
      <View key={stars} className="flex-row items-center gap-2 mb-2">
        <Text className="text-sm text-foreground w-12">{stars} ★</Text>
        <View className="flex-1 h-2 bg-border rounded-full overflow-hidden">
          <View
            className="h-full bg-primary"
            style={{ width: `${percentage}%` }}
          />
        </View>
        <Text className="text-sm text-muted w-12 text-right">{count}</Text>
      </View>
    );
  };

  return (
    <ScreenContainer className={`flex-1 ${language === "ar" ? "flex-row-reverse" : ""}`}>
      <ScrollView contentContainerStyle={{ flexGrow: 1 }} className="p-4">
        <View className="gap-6">
          {/* Header */}
          <View className="gap-2">
            <Text className="text-3xl font-bold text-foreground">
              Ratings & Reviews
            </Text>
            <Text className="text-sm text-muted">
              See what users think about our app
            </Text>
          </View>

          {/* Overall Rating */}
          <View className="bg-surface rounded-2xl p-4 border border-border">
            <View className="flex-row items-center gap-4 mb-4">
              <View className="items-center">
                <Text className="text-5xl font-bold text-primary">
                  {stats.averageRating.toFixed(1)}
                </Text>
                <View className="flex-row gap-1 mt-1">
                  {[1, 2, 3, 4, 5].map((i) => (
                    <Text
                      key={i}
                      className={i <= Math.round(stats.averageRating) ? "text-primary" : "text-border"}
                    >
                      ★
                    </Text>
                  ))}
                </View>
              </View>
              <View className="flex-1">
                <Text className="text-lg font-semibold text-foreground mb-3">
                  Based on {stats.totalReviews} reviews
                </Text>
                {[5, 4, 3, 2, 1].map((stars) =>
                  renderRatingBar(stars, stats.ratingDistribution[stars] || 0)
                )}
              </View>
            </View>
          </View>

          {/* Submit Review Button */}
          {!showReviewForm && (
            <Pressable
              onPress={() => setShowReviewForm(true)}
              className="bg-primary rounded-lg p-4 items-center active:opacity-70"
            >
              <Text className="text-base font-semibold text-background">
                Write a Review
              </Text>
            </Pressable>
          )}

          {/* Review Form */}
          {showReviewForm && (
            <View className="bg-surface rounded-2xl p-4 border border-border gap-3">
              <Text className="text-lg font-semibold text-foreground">
                Share Your Experience
              </Text>

              {/* Rating Selection */}
              <View>
                <Text className="text-sm font-semibold text-foreground mb-2">
                  Rating
                </Text>
                <View className="flex-row gap-2">
                  {[1, 2, 3, 4, 5].map((star) => (
                    <Pressable
                      key={star}
                      onPress={() => setSelectedRating(star)}
                      className="p-2"
                    >
                      <Text
                        className={`text-3xl ${
                          star <= selectedRating ? "text-primary" : "text-border"
                        }`}
                      >
                        ★
                      </Text>
                    </Pressable>
                  ))}
                </View>
              </View>

              {/* Title */}
              <TextInput
                placeholder="Review title"
                value={reviewTitle}
                onChangeText={setReviewTitle}
                className="bg-background rounded-lg p-3 text-foreground border border-border"
                placeholderTextColor="#999"
              />

              {/* Content */}
              <TextInput
                placeholder="Share your detailed experience"
                value={reviewContent}
                onChangeText={setReviewContent}
                multiline
                numberOfLines={4}
                className="bg-background rounded-lg p-3 text-foreground border border-border"
                placeholderTextColor="#999"
              />

              {/* Buttons */}
              <View className="flex-row gap-2">
                <Pressable
                  onPress={() => setShowReviewForm(false)}
                  className="flex-1 bg-border rounded-lg p-3 items-center active:opacity-70"
                >
                  <Text className="text-base font-semibold text-foreground">
                    Cancel
                  </Text>
                </Pressable>
                <Pressable
                  onPress={handleSubmitReview}
                  disabled={isSubmitting}
                  className={`flex-1 rounded-lg p-3 items-center ${
                    isSubmitting ? "bg-gray-400" : "bg-primary"
                  }`}
                >
                  {isSubmitting ? (
                    <ActivityIndicator color="#fff" />
                  ) : (
                    <Text className="text-base font-semibold text-background">
                      Submit
                    </Text>
                  )}
                </Pressable>
              </View>
            </View>
          )}

          {/* Reviews List */}
          <View className="gap-3">
            <Text className="text-lg font-semibold text-foreground">
              Most Helpful Reviews
            </Text>
            {reviews.map((review) => (
              <View
                key={review.id}
                className="bg-surface rounded-2xl p-4 border border-border gap-2"
              >
                {/* Header */}
                <View className="flex-row items-center justify-between mb-2">
                  <View className="flex-1">
                    <Text className="text-base font-semibold text-foreground">
                      {review.userName}
                    </Text>
                    <View className="flex-row gap-1 mt-1">
                      {[1, 2, 3, 4, 5].map((i) => (
                        <Text
                          key={i}
                          className={i <= review.rating ? "text-primary" : "text-border"}
                        >
                          ★
                        </Text>
                      ))}
                    </View>
                  </View>
                  {review.verified && (
                    <View className="bg-success/20 px-2 py-1 rounded">
                      <Text className="text-xs text-success font-semibold">
                        Verified
                      </Text>
                    </View>
                  )}
                </View>

                {/* Title */}
                <Text className="text-base font-semibold text-foreground">
                  {review.title}
                </Text>

                {/* Content */}
                <Text className="text-sm text-muted leading-relaxed">
                  {review.content}
                </Text>

                {/* Footer */}
                <View className="flex-row items-center justify-between mt-3 pt-3 border-t border-border">
                  <Text className="text-xs text-muted">
                    {new Date(review.timestamp).toLocaleDateString()}
                  </Text>
                  <Pressable
                    onPress={() => RatingsReviewsService.markHelpful(review.id)}
                    className="flex-row items-center gap-1 active:opacity-70"
                  >
                    <Text className="text-xs text-primary">👍</Text>
                    <Text className="text-xs text-primary font-semibold">
                      {review.helpful}
                    </Text>
                  </Pressable>
                </View>

                {/* Developer Response */}
                {review.response && (
                  <View className="mt-3 pt-3 border-t border-border bg-primary/5 rounded-lg p-3">
                    <Text className="text-xs font-semibold text-primary mb-1">
                      Developer Response
                    </Text>
                    <Text className="text-xs text-foreground">
                      {review.response.text}
                    </Text>
                  </View>
                )}
              </View>
            ))}
          </View>
        </View>
      </ScrollView>
    </ScreenContainer>
  );
}
