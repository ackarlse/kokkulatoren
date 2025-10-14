import { View, Text, Image, StyleSheet } from "react-native";

export default function UserInfo(){
    return(
        <View>
            <Text style = {styles.text}>Hei på Harald</Text>
        </View>
    )
}

const styles = StyleSheet.create({
    text: {
        color: "#000",
    }
});