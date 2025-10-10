import { Tabs, useLocalSearchParams } from "expo-router";
export default function StudentDetailLayout() {
  //const { id } = useLocalSearchParams();
  const id = 2;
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
        name="index"
        initialParams={{ id }}
        options={{
          title: "View",

        }}
      />
      <Tabs.Screen
        name="edit"
        options={{
          title: "Edit",
          href: `/recipes/${id}/edit`,
          headerShown: false,
        }}
      />
      <Tabs.Screen
        name="delete"
        initialParams={{ id }}
        options={{
          title: "Delete",
          headerShown: false,
        }}
      />
    </Tabs>
  );
}