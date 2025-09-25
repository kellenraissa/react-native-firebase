import {View, Text, FlatList} from 'react-native';
import {Link, router} from 'expo-router';
import Button from '../components/Button';

export default function Home() {
  function handleNavigate() {
    router.replace('/dashboard');
  }
  return (
    <View
      style={{
        flex: 1,
        alignItems: 'center',
        justifyContent: 'center',
      }}>
      <FlatList
        data={[
          {id: 1, name: 'Kellen'},
          {id: 2, name: 'Raissa'},
          {id: 3, name: ' Brito'},
          {id: 4, name: 'Pinho'},
        ]}
        style={{
          gap: 5,
          rowGap: 20,
          maxHeight: 200,
          width: '100%',
        }}
        contentContainerStyle={{
          paddingHorizontal: 10,
          gap: 10,
        }}
        keyExtractor={item => item.id.toString()}
        renderItem={({item}) => (
          <Button
            variant="confirm"
            title={item.name}
            onPress={() => {
              router.push(`/user/${item.name}`);
            }}
          />
        )}
      />
      <Text>Página inicial 🚀</Text>

      <Link href="/details" asChild>
        <Button title="Ir para Detalhes" />
      </Link>
      <Link href="/user/123" asChild>
        <Button title="Ir para User" />
      </Link>

      <Button title="Ir para Painel" onPress={handleNavigate} />
    </View>
  );
}
