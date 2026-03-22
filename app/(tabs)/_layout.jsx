import { Tabs } from "expo-router";
import { Image } from "react-native";

export default function TabLayout() {
  return (
    <Tabs
      screenOptions={{
        // 這裡設定選中與未選中的文字顏色
        tabBarActiveTintColor: "#6200EE",
        tabBarInactiveTintColor: "#666666",
        headerShown: false,
        contentStyle: { flex: 1 },
      }}
    >
      <Tabs.Screen
        name="index"
        options={{
          title: "Home",
          tabBarIcon: ({ focused }) => (
            <Image
              source={
                focused
                  ? require("../../assets/icons/icon_home_actived.png") // 選中時的圖
                  : require("../../assets/icons/icon_home.png") // 未選中時的圖
              }
              style={{ width: 24, height: 24 }}
            />
          ),
        }}
      />

      <Tabs.Screen
        name="wishlist"
        options={{
          title: "Wishlist",
          tabBarIcon: ({ focused }) => (
            <Image
              source={
                focused
                  ? require("../../assets/icons/icon_bookmark_actived.png")
                  : require("../../assets/icons/icon_bookmark.png")
              }
              style={{ width: 24, height: 24 }}
            />
          ),
        }}
      />
      <Tabs.Screen
        name="mybooks"
        options={{
          title: "My Books",
          tabBarIcon: ({ focused }) => (
            <Image
              source={
                focused
                  ? require("../../assets/icons/icon_mybook_actived.png")
                  : require("../../assets/icons/icon_mybook.png")
              }
              style={{ width: 24, height: 24 }}
            />
          ),
        }}
      />
    </Tabs>
  );
}
