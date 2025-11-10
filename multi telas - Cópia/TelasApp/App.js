import React from 'react';
import { NavigationContainer } from '@react-navigation/native';
import { createStackNavigator } from '@react-navigation/stack';

import HomeScreen from './src/HomeScreen';
import Nivel0 from './src/Nivel0';
import Nivel1 from './src/Nivel1';
import Nivel2 from './src/Nivel2';
import Nivel3 from './src/Nivel3';

const Stack = createStackNavigator();

export default function App() {
  return (
    <NavigationContainer>
      <Stack.Navigator>
        <Stack.Screen name="Início" component={HomeScreen} />
        <Stack.Screen name="Nivel0" component={Nivel0} />
        <Stack.Screen name="Nivel1" component={Nivel1} />
        <Stack.Screen name="Nivel2" component={Nivel2} />
        <Stack.Screen name="Nivel3" component={Nivel3} />
      </Stack.Navigator>
    </NavigationContainer>
  );
}
