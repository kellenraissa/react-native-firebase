import {View, Text, Button} from 'react-native';
import {useRouter} from 'expo-router';
import {useLocalSearchParams} from 'expo-router';

export default function User() {
  const {id} = useLocalSearchParams();
  const router = useRouter();

  return (
    <View
      style={{
        flex: 1,
        alignItems: 'center',
        justifyContent: 'center',
      }}>
      <Text>Essa é a tela de User 🎉 {id}</Text>

      <Button title="Voltar" onPress={() => router.back()} />
    </View>
  );
}
