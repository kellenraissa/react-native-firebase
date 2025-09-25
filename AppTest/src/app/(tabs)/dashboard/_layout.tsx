import {Tabs} from 'expo-router';
import FontAwesome from '@expo/vector-icons/FontAwesome';

export default function Layout() {
  return (
    <Tabs>
      <Tabs.Screen
        name="index"
        options={{
          headerShown: false,
          title: 'Painel',
          tabBarIcon: ({focused, color, size}) => {
            if (focused) {
              return <FontAwesome name="tags" color={color} size={size} />;
            }
            return <FontAwesome name="tag" color={color} size={size} />;
          },
        }}
      />
      <Tabs.Screen
        name="settings"
        options={{
          headerShown: false,
          title: 'Configuração',
          tabBarIcon: ({focused, color, size}) => {
            if (focused) {
              return <FontAwesome name="key" color={color} size={size} />;
            }
            return <FontAwesome name="key" color={color} size={size} />;
          },
        }}
      />
    </Tabs>
  );
}
