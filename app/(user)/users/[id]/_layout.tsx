import { Tabs, useLocalSearchParams } from "expo-router";

export default function RecipeDetailLayout() {
  const { id } = useLocalSearchParams();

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
        name="[id]"
        initialParams={{ id }}
        options={{
          title: "View",

        }}
      />
    
    </Tabs>
  );
}