import { View, Text, TouchableOpacity, StyleSheet } from "react-native";
import { useRouter } from "expo-router";
import CameraView from "../components/CameraView";

export default function CameraScreen() {
  const router = useRouter();

  return (
    <View style={styles.container}>
      <CameraView />
      <TouchableOpacity
        style={styles.enterButton}
        onPress={() => router.replace("/(tabs)/home")}
      >
        <Text style={styles.enterText}>Enter Wardrobe Escape</Text>
      </TouchableOpacity>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: "#000" },
  enterButton: {
    position: "absolute",
    bottom: 50,
    alignSelf: "center",
    backgroundColor: "#8FA6A1",
    padding: 14,
    borderRadius: 12,
  },
  enterText: { color: "#fff", fontWeight: "600" },
});