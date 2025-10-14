import { Image, View, StyleSheet } from "react-native";

// Er foreløpig placeholder for å se så vi får komponentene våre på plass. 
// Må endres slik at brukerne kan velge eget bilde.

const uri = "https://placehold.co/100";
const uriWithFormat = `${uri}/jpg`;

export default function ProfilePicture(){
    return(
        <View>
            <Image
                source={{
                    uri: uriWithFormat,
                }}
                style={styles.image}
            />
        </View>
    )
}

const styles = StyleSheet.create({
    image: {
    width: 100,
    height: 100,
    borderRadius: 50,
    marginVertical: 15,
    borderWidth: 2,
    borderColor: "#000",
  }
})