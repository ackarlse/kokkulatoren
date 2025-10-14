import { useLocalSearchParams } from "expo-router";
import { View, Text, StyleSheet } from "react-native";
import { Link, Stack } from "expo-router";
import UserInfo from "@/components/UserInfo";
import ProfilePicture from "@/components/ProfilePicture";

// Må endres senere så vi kan få verdier fra databasen. 
// Bruker bare dummy data nå for å plassere og stilsette.
const age: number = 30; 
const name: string = "Bjørn";

export default function ShowText(){
    
    const { id } = useLocalSearchParams<{ id?: string}>();
    // Konverterer til riktig type
    const numericID: number = Number(id);

    return(
        <View>
          <Stack.Screen
            options={{
              title: `Profilside for ${name}`,
            }}
          />
          <ProfilePicture/>
          <UserInfo id={numericID} age={age} name={name}/>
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