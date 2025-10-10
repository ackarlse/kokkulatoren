import { Slot, Stack } from 'expo-router';
import { Image } from 'react-native';


function LogoTitle() {
  return (
    <Image
      source={require("../assets/logo.png")} // put your file in /assets
      style={{ width: 120, height: 32 }}
      resizeMode="contain"
      accessible
      accessibilityLabel="Kokkulatoren"
    />
  );
}

export default function RootLayout() {
  return (

    <Stack
      screenOptions={{
        headerTitle: () => <LogoTitle />,
        headerTitleAlign: "center",
      }}
    >
      <Stack.Screen name="index" options={{ title: 'Kokkulatoren' }} />
    </Stack>


  );
}
