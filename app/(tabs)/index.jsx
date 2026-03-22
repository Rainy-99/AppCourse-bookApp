import {
  View,
  Text,
  Image,
  ScrollView,
  TouchableOpacity,
  StyleSheet,
} from "react-native";
import { StatusBar } from "expo-status-bar";
import { useSafeAreaInsets } from "react-native-safe-area-context";
import { books } from "../../conponent/books";
import { useRouter } from "expo-router";
import Drawer from "../../conponent/drawer";
import { useState } from "react";

export default function Home() {
  const insets = useSafeAreaInsets();
  const router = useRouter();
  const [drawerOpen, setDrawerOpen] = useState(false);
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
      <Drawer isOpen={drawerOpen} onClose={() => setDrawerOpen(false)} />
      <StatusBar style="auto" />

      {/* Header */}
      <View style={styles.header}>
        <View style={styles.iconWrapper}>
          <TouchableOpacity
            style={styles.iconWrapper}
            onPress={() => setDrawerOpen(true)} // ← add this
          >
            <Image
              source={require("../../assets/icons/icon_menu.png")}
              style={styles.icon}
            />
          </TouchableOpacity>
        </View>
        <View style={styles.iconWrapper}>
          <Image
            source={require("../../assets/icons/icon_search.png")}
            style={styles.icon}
          />
        </View>
      </View>
      <ScrollView style={styles.scrollContainer} nestedScrollEnabled={true}>
        {/* Popular Books */}
        <Text style={styles.title}>Popular Books</Text>

        <ScrollView
          horizontal={true}
          showsHorizontalScrollIndicator={false}
          style={{ marginVertical: 16, marginBottom: 0 }}
        >
          <View style={styles.row}>
            {books.slice(0, 3).map((book) => (
              <View style={styles.bookItem} key={book.id}>
                <TouchableOpacity
                  onPress={() => router.push(`/book/${book.id}`)}
                >
                  <Image source={book.image} style={styles.bookImage} />
                </TouchableOpacity>

                <Text style={styles.bookTitle}>{book.title}</Text>
                <Text style={styles.author}>{book.author}</Text>
              </View>
            ))}
          </View>
        </ScrollView>

        {/* Newest */}
        <Text style={styles.title}>Newest</Text>
        <ScrollView
          horizontal={true}
          showsHorizontalScrollIndicator={false}
          style={{ marginVertical: 16 }}
        >
          <View style={styles.row}>
            {books.slice(3, 6).map((book) => (
              <View style={styles.bookItem} key={book.id}>
                <TouchableOpacity
                  onPress={() => router.push(`/book/${book.id}`)}
                >
                  <Image source={book.image} style={styles.bookImage} />
                </TouchableOpacity>

                <View style={styles.starRow}>{renderStars(book.rating)}</View>
                <Text style={styles.bookTitle}>{book.title}</Text>
                <Text style={styles.author}>{book.author}</Text>
              </View>
            ))}
          </View>
        </ScrollView>
      </ScrollView>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#fff",
    padding: 0,
  },

  header: {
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
  scrollContainer: {
    flex: 1,
  },

  title: {
    fontSize: 24,
    paddingHorizontal: 20,
    paddingTop: 16,
    fontWeight: "500",
  },

  bookItem: {
    width: 140,
  },

  bookImage: {
    width: 140,
    height: 200,
    borderRadius: 6,
    marginBottom: 16,
  },

  bookTitle: {
    marginBottom: 8,
    fontSize: 16,
    fontWeight: "500",
  },

  author: {
    opacity: 0.5,
    fontSize: 12,
    fontWeight: "500",
  },

  row: {
    flexDirection: "row",
    justifyContent: "space-between",
    paddingHorizontal: 20,
    gap: 16,
  },
  starRow: {
    flexDirection: "row",
    marginBottom: 8,
  },

  star: {
    width: 14,
    height: 14,
    marginRight: 4,
  },
});
