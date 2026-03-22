import { View, Text, Image, TouchableOpacity, StyleSheet } from "react-native";

export default function Drawer({ isOpen, onClose }) {
  if (!isOpen) return null;

  return (
    <>
      {/* Dark overlay behind drawer */}
      <TouchableOpacity style={styles.overlay} onPress={onClose} />

      {/* Drawer panel */}
      <View style={styles.drawer}>
        {/* Profile */}
        <View style={styles.profile}>
          <Image
            source={require("../assets/profile.gif")}
            style={styles.avatar}
          />
          <Text style={styles.name}>Rainy</Text>
        </View>

        <View style={styles.divider} />

        {/* Menu Items */}
        <TouchableOpacity style={styles.menuItem} onPress={onClose}>
          <Image
            source={require("../assets/icons/icon_home.png")}
            style={styles.menuIcon}
          />
          <Text style={styles.menuText}>Home</Text>
        </TouchableOpacity>

        <TouchableOpacity style={styles.menuItem}>
          <Image
            source={require("../assets/icons/icon_account.png")}
            style={styles.menuIcon}
          />
          <Text style={styles.menuText}>Account</Text>
        </TouchableOpacity>

        <TouchableOpacity style={styles.menuItem}>
          <Image
            source={require("../assets/icons/icon_settings.png")}
            style={styles.menuIcon}
          />
          <Text style={styles.menuText}>Setting</Text>
        </TouchableOpacity>
      </View>
    </>
  );
}

const styles = StyleSheet.create({
  overlay: {
    position: "absolute",
    top: 0,
    left: 0,
    right: 0,
    bottom: 0,
    backgroundColor: "rgba(0,0,0,0.3)",
    zIndex: 1,
  },
  drawer: {
    position: "absolute",
    top: 0,
    left: 0,
    bottom: 0,
    width: "80%",
    backgroundColor: "#fff",
    zIndex: 2,
    marginTop: 32,
  },
  profile: {
    paddingTop: 40,
    paddingBottom: 16,
    paddingHorizontal: 16,
    paddingLeft: 16,
  },
  avatar: {
    width: 48,
    height: 48,
    borderRadius: 999,
    marginBottom: 16,
  },
  name: {
    fontSize: 24,
    fontWeight: "500",
  },
  divider: {
    height: 1,
    backgroundColor: "#EDEDEF",
    marginBottom: 8,
  },
  menuItem: {
    flexDirection: "row",
    padding: 16,
  },
  menuIcon: {
    width: 24,
    height: 24,
    color: "gray",
    marginRight: 32,
  },
  menuText: {
    fontSize: 16,
    color: "gray",
  },
});
