import {View, Text, Button} from 'react-native';
import {useRouter} from 'expo-router';

export default function Settings() {
  const router = useRouter();

  return (
    <View
      style={{
        flex: 1,
        alignItems: 'center',
        justifyContent: 'center',
      }}>
      <Text>Configuração🎉</Text>

      <Button title="Voltar" onPress={() => router.back()} />
    </View>
  );
}
