import { View, Image, StyleSheet } from "react-native";

export default function Home() {
  return (
    <View style={styles.container}>
      <Image
        source={require("../../assets/images/outfit-placeholder.jpg")}
        style={styles.image}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: "#fff" },
  image: { width: "100%", height: "100%", resizeMode: "cover" },
});