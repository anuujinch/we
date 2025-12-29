import { View, Text, FlatList, Image, StyleSheet } from "react-native";
import { closet } from "../../data/closet";

export default function Closet() {
  return (
    <FlatList
      data={closet}
      numColumns={3}
      keyExtractor={(item) => item.id}
      renderItem={({ item }) => (
        <Image source={{ uri: item.image }} style={styles.item} />
      )}
    />
  );
}

const styles = StyleSheet.create({
  item: {
    width: "30%",
    aspectRatio: 1,
    margin: "1.5%",
    borderRadius: 8,
  },
});