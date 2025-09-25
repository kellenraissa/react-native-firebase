import {Stack} from 'expo-router';
import 'expo-router/entry';

export default function RootLayout() {
  return (
    <Stack
      screenOptions={{
        headerStyle: {
          backgroundColor: '#f4511e',
        },
        headerTintColor: '#fff',
        headerTitleStyle: {
          fontWeight: 'bold',
        },
      }}>
      <Stack.Screen name="index" options={{title: 'Home'}} />
      <Stack.Screen name="details" options={{title: 'Detalhes'}} />
      <Stack.Screen name="user/[id]" options={{title: 'Usuários'}} />
      <Stack.Screen name="(tabs)" options={{headerShown: false}} />
    </Stack>
  );
}
