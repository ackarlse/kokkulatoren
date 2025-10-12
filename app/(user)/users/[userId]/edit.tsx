import { Text } from "react-native"
import { useLocalSearchParams } from "expo-router";
export default function Edit(){
    const { userId } = useLocalSearchParams<{ userId: string }>();
    return <Text>Rediger Bruker {userId}</Text>
}