import { Link, Stack, useLocalSearchParams, router } from "expo-router";
import { View } from "react-native";

export default function CustomView() {
  const { userId } = useLocalSearchParams();
  return (
    <View>
      <Stack.Screen
        options={{
          title: `${userId}..`,
          headerRight: () => (
            // Bruker en link for å navigere til modalen
            // asChild sender linkens props til Pressable
            // slik at den oppfører seg som en vanlig knapp
            // men likevel navigerer til modalen
            // id sendes med som query parameter
            // slik at modalen kan bruke den til å hente studenten
            <Link href={`/(modals)/remove-student?userId=${userId}`} asChild>
                Link
            </Link>
          ),
        }}
      />
      </View>

  );
}