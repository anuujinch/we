import { FlatList, TouchableOpacity, Image, Text, StyleSheet } from "react-native";
type SelectorItem = {
  id: string;
  label: string;
  image: string;
};

type Props = {
  data: SelectorItem[];
};

export default function HorizontalSelector({ data }: Props) {
  return (
    <FlatList
      horizontal
      showsHorizontalScrollIndicator={false}
      data={data}
      keyExtractor={(item) => item.id}
      renderItem={({ item }) => (
        <TouchableOpacity style={styles.card}>
          <Image source={{ uri: item.image }} style={styles.image} />
          <Text style={styles.label}>{item.label}</Text>
        </TouchableOpacity>
      )}
    />
  );
}

const styles = StyleSheet.create({
  card: { marginRight: 12, alignItems: "center" },
  image: { width: 120, height: 160, borderRadius: 12 },
  label: { marginTop: 6, fontSize: 12 },
});