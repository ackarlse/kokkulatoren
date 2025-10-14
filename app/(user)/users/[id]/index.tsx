import { useLocalSearchParams } from "expo-router";
import { View, Text, StyleSheet } from "react-native";
import { Link, Stack } from "expo-router";
import UserInfo from "@/components/UserInfo";

export default function ShowText(){
    
    const { id } = useLocalSearchParams();
    return(
        <View>
          <Stack.Screen
            options={{
              title: `Profilside for ${id}`,
            }}
          />
          <UserInfo/>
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
      color: "#000",
    },
  });