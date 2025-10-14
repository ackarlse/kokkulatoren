import { Link } from "expo-router";
import { StatusBar } from "expo-status-bar";
import { Text, View, StyleSheet } from "react-native"
export default function Index(){
    return (  
<>
    <View style={styles.container}>
        <Text>Kokkulatoren</Text>
        <Link href={`recipes/`}>Oppskrifter</Link>

        <StatusBar style="auto" />
    </View>
        <View style={styles.container}>
        <Text>Kokkulatoren</Text>
       
        <Link href={`users/list`}>Brukere</Link>
        <StatusBar style="auto" />
    </View>
    </>
);
}

const styles = StyleSheet.create({
    container: {
      flex: 1,
      backgroundColor: '#fff',
      alignItems: 'center',
      justifyContent: 'center',
    },
    text: {
      color: '#000',
    },
  });
