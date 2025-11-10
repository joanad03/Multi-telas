import React from 'react';
import { View, Text, Button, StyleSheet } from 'react-native';

export default function HomeScreen({ navigation }) {
  return (
    <View style={styles.container}>
      <Text style={styles.title}>Desafios Interativos</Text>

      <View style={styles.buttonContainer}>
        <Button title="Nível 0" color="#ADD8E6" onPress={() => navigation.navigate('Nivel0')} />
      </View>

      <View style={styles.buttonContainer}>
        <Button title="Nível 1" color="#ADD8E6" onPress={() => navigation.navigate('Nivel1')} />
      </View>

      <View style={styles.buttonContainer}>
        <Button title="Nível 2" color="#ADD8E6" onPress={() => navigation.navigate('Nivel2')} />
      </View>

      <View style={styles.buttonContainer}>
        <Button title="Nível 3" color="#ADD8E6" onPress={() => navigation.navigate('Nivel3')} />
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#E6E6FA',
    alignItems: 'center',
    justifyContent: 'center',
  },
  title: {
    fontSize: 24,
    color: '#4B0082',
    fontWeight: 'bold',
    marginBottom: 20,
  },
  buttonContainer: {
    width: 200,
    marginVertical: 8,
  },
});
