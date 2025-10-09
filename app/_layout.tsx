import { Stack } from "expo-router";


export default function RootLayout(){

    <Stack screenOptions={{
        headerStyle: {
          backgroundColor: "#002266",
        },
        headerTintColor: "#fff",
        headerTitleStyle: {
            fontWeight: "bold",
          },
        }}>
        <Stack.Screen name="index" options={{title: 'Kokkulatoren'}} />
    </Stack>

}