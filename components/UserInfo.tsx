import { View, Text, Image, StyleSheet } from "react-native";

type UserProps = {
    id?: number;
    age?: number;
    name?: string;
};

export default function UserName({id, age, name} : UserProps){
    return(
        <View>
            <Text style = {styles.text}><Text style={{fontWeight: "bold"}}>Navn: </Text>{name}</Text>
            <Text style = {styles.text}><Text style={{ fontWeight: "bold" }}>Alder:</Text> {age}</Text>
            <Text style = {styles.text}><Text style={{ fontWeight: "bold" }}>BrukerID:</Text> {id}</Text>
        </View>
    )
}

const styles = StyleSheet.create({
    text: {
        fontSize: 20,
        color: "#000",
    }
});