import { ScrollView, Text, StyleSheet } from "react-native";
import HorizontalSelector from "../../components/HorizontalSelector";
import { stylesData, moods, events } from "../../data";

export default function Events() {
  return (
    <ScrollView style={styles.container}>
      <Text style={styles.title}>Which style?</Text>
      <HorizontalSelector data={stylesData} />

      <Text style={styles.title}>What mood?</Text>
      <HorizontalSelector data={moods} />

      <Text style={styles.title}>Which event?</Text>
      <HorizontalSelector data={events} />
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: { padding: 16 },
  title: {
    fontSize: 18,
    fontWeight: "600",
    marginVertical: 12,
  },
});