import { useLocalSearchParams } from "expo-router";
import { View, Text, StyleSheet } from "react-native";
import { Link, Stack } from "expo-router";

export default function ShowText(){
    
    const { id } = useLocalSearchParams();
    return(
        <View>
      <Stack.Screen
        options={{
          title: `${id}`,
          headerRight: () => (
            // Bruker en link for å navigere til modalen
            // asChild sender linkens props til Pressable
            // slik at den oppfører seg som en vanlig knapp
            // men likevel navigerer til modalen
            // id sendes med som query parameter
            // slik at modalen kan bruke den til å hente studenten
            <Link href={`/(modals)/remove-student?id=${id}`} asChild>
                Link
            </Link>
          ),
        }}
      />
      </View>
    )
}

const styles = StyleSheet.create({
    container: {
      flex: 1,
      backgroundColor: '#fff',
      alignItems: 'center',
      justifyContent: 'center',
    },
    text: {
      color: '#fff',
    },
  });