import { Text } from "react-native"
import { useLocalSearchParams } from "expo-router";
export default function Edit(){
    const { id } = useLocalSearchParams<{ id: string }>();
    return <Text>Rediger Oppskirft {id}</Text>
}