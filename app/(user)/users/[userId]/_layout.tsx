import { Tabs, useLocalSearchParams } from "expo-router";
export default function UserDetailLayout() {
  const { userId } = useLocalSearchParams();

  return (
    <Tabs
      screenOptions={{
        headerStyle: {
          backgroundColor: "#fff",
        },
        headerTintColor: '#000',
        headerTitleStyle: {
          fontWeight: "bold",
        },
      }}
    >
      <Tabs.Screen
        name="back"
        options={{
          title: "Back",
        }}
      />
      
      <Tabs.Screen
        name="edit"
        options={{
          title: "Edit",
          href: `/users/${userId}/edit`,
          headerShown: false,
        }}
      />
      <Tabs.Screen
        name="delete"
        initialParams={{ userId }}
        options={{
          title: "Delete",
          headerShown: false,
        }}
      />
    </Tabs>
  );
}