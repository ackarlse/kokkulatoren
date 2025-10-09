import { Link } from "expo-router";
import { View, Text, StyleSheet } from "react-native";


export default function EmptyRecipe(){
    return (
        <View style={styles.container}>
          <Text>Ingen student funnet.</Text>
          <Link href="/students" style={styles.link}>
            <Text style={styles.linkText}>Tilbake til studentlisten</Text>
          </Link>
        </View>
      );
    };


    const styles = StyleSheet.create({
        container: {
          flex: 1,
          padding: 20,
        },
        title: {
          fontSize: 24,
          fontWeight: "bold",
          marginVertical: 20,
          color: "#002266",
        },
      
        link: {
          backgroundColor: "#002266",
          padding: 15,
          borderRadius: 8,
          marginVertical: 8,
          alignItems: "center",
        },
        linkText: {
          color: "white",
          fontWeight: "bold",
        },
      });