import { Link } from "expo-router"
import { Text, View, StyleSheet } from "react-native"

type Recipe = {
    id: string;
    name: string;
  };

export default function Recipes(){

    const recipe : Recipe[] = [
        {
            id: "123456",
            name: "Pannekakter",
        },
        {
            id: "654321",
            name: "Vafler",
          },

    ]

    return (
        <View style={styles.container}>
            {recipe.map(re  =>  <Link  key={re.id}
            href={`/recipes/${re.name}`}>Oppskrift</Link> )}
           
            
        </View>
)}

const styles = StyleSheet.create({
container: {
  flex: 1,
  backgroundColor: '#fff',
  alignItems: 'center',
  justifyContent: 'center',
},
});