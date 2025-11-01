import { Stack } from "expo-router";

export default function MainLayout() {
  return (
    <Stack
      screenOptions={{
        headerBackTitle: "Back",
        headerTintColor: "#6c63ff",
        headerTitleStyle: { color: "#6c63ff", fontFamily: "UrbanistBold700"},
        headerStyle: { backgroundColor: "#FFFEFE" },
      }}
    >
      <Stack.Screen
        name="index"
        options={{
          headerShown: true,
          title: "My Tasks",
          headerLargeTitle: true,
          headerShadowVisible: false,
        }}
      />
      <Stack.Screen
        name="modal/add"
        options={{
          presentation: "modal",
          title: "New Task",
          headerShadowVisible: false,
        }}
      />
      <Stack.Screen
        name="modal/edit/[id]"
        options={{
          presentation: "modal",
          title: "Edit Task",
          headerShadowVisible: false,
        }}
      />
    </Stack>
  );
}
