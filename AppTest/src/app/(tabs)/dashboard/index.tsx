import {View, Text, Button} from 'react-native';
import {useRouter} from 'expo-router';

export default function Dasboard() {
  const router = useRouter();

  return (
    <View
      style={{
        flex: 1,
        alignItems: 'center',
        justifyContent: 'center',
      }}>
      <Text>Essa é a tela de Dashboard 🎉</Text>

      <Button title="Voltar" onPress={() => router.push('/')} />
    </View>
  );
}
