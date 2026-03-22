import { View, Text, Image, TouchableOpacity, StyleSheet, ScrollView } from "react-native";
import { router, useLocalSearchParams } from "expo-router";
import { useSafeAreaInsets } from "react-native-safe-area-context";
import { useState } from "react";
import { books } from "../../conponent/books";

export default function BookDetail() {
  const insets = useSafeAreaInsets();
  const { id } = useLocalSearchParams();
  const [bookmarked, setBookmarked] = useState(false);

  const book = books.find((b) => b.id === id);
  if (!book) return null;

  const renderStars = (rating) => {
    return [1, 2, 3, 4, 5].map((i) => (
      <Image
        key={i}
        source={
          i <= rating
            ? require("../../assets/icons/icon_star_filled.png")
            : require("../../assets/icons/icon_star_empty.png")
        }
        style={styles.star}
      />
    ));
  };

return (
  <View style={[styles.container, { paddingTop: insets.top }]}>
    {/* Header stays outside ScrollView so it doesn't scroll away */}
    <View style={styles.header}>
      <TouchableOpacity
        style={styles.iconWrapper}
        onPress={() => router.back()}
      >
        <Image
          source={require("../../assets/icons/icon_back.png")}
          style={styles.icon}
        />
      </TouchableOpacity>
      <TouchableOpacity
        style={styles.iconWrapper}
        onPress={() => setBookmarked(!bookmarked)}
      >
        <Image
          source={
            bookmarked
              ? require("../../assets/icons/icon_bookmark_actived.png")
              : require("../../assets/icons/icon_bookmark.png")
          }
          style={styles.icon}
        />
      </TouchableOpacity>
    </View>

    <ScrollView contentContainerStyle={styles.scrollContent}>
      <Image source={book.image} style={styles.bookImage} />
      <View style={styles.info}>
        <Text style={styles.title}>{book.title}</Text>
        <Text style={styles.author}>{book.author}</Text>
        <View style={styles.ratingRow}>
          {renderStars(book.rating)}
          <Text style={styles.ratingBold}>{book.rating}.0</Text>
          <Text style={styles.ratingLight}> / 5.0</Text>
        </View>
      </View>
      <Text style={styles.description}>{book.description}</Text>
      <TouchableOpacity style={styles.buyButton}>
        <Text style={styles.buyText}>BUY NOW FOR ${book.price}</Text>
      </TouchableOpacity>
    </ScrollView>
  </View>
);
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#fff",
  },
  header: {
    width: "100%",
    flexDirection: "row",
    justifyContent: "space-between",
    padding: 8,
  },
  iconWrapper: {
    padding: 8,
  },
  icon: {
    width: 24,
    height: 24,
  },
  scrollContent: {
    paddingHorizontal: 20,
    alignItems: "center",
    paddingBottom: 40,
  },
  bookImage: {
    width: 210,
    height: 300,
    borderRadius: 6,
    marginTop: 8,
    marginBottom: 28,
    alignSelf: "center",
  },
  info: {
    marginBottom: 16,
    paddingHorizontal: 55,
    justifyContent: "space-between",
    gap: 8,
  },
  title: {
    fontSize: 24,
    fontWeight: "500",
    textAlign: "center",
  },
  author: {
    fontSize: 14,
    opacity: 0.5,
    textAlign: "center",
  },
  ratingRow: {
    flexDirection: "row",
    alignItems: "center",
    gap: 4,
  },
  star: {
    width: 16,
    height: 16,
  },
  ratingBold: {
    marginLeft: 8,
    fontSize: 14,
    color: "#000",
  },
  ratingLight: {
    fontSize: 14,
    color: "gray",
  },
  description: {
    fontSize: 14,
    lineHeight: 24,
    textAlign: "center",
  },
  buyButton: {
    backgroundColor: "#6200EE",
    paddingVertical: 10,
    paddingHorizontal: 16,
    borderRadius: 4,
    marginTop: 28,
  },
  buyText: {
    color: "#fff",
    fontWeight: "700",
    fontSize: 14,
    letterSpacing: 1,
  },
});
