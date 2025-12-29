import { Tabs } from "expo-router";

export default function TabsLayout() {
  return (
    <Tabs
      screenOptions={{
        headerStyle: { backgroundColor: "#8FA6A1" },
        headerTintColor: "#fff",
        tabBarActiveTintColor: "#8FA6A1",
      }}
    >
      <Tabs.Screen name="home" />
      <Tabs.Screen name="closet" />
      <Tabs.Screen name="events" />
    </Tabs>
  );
}