import React, { useState } from 'react';
import { View, Text, TextInput, StyleSheet } from 'react-native';

export default function Nivel2() {
  const [idade, setIdade] = useState('');

  return (
    <View style={styles.container}>
      <Text style={styles.title}>Nível 2</Text>
      <TextInput
        style={styles.input}
        placeholder="Quantos anos tens?"
        keyboardType="numeric"
        value={idade}
        onChangeText={setIdade}
      />
      {idade ? (
        <Text style={styles.text}>Tens {idade} anos.</Text>
      ) : (
        <Text style={styles.text}>Escreve a tua idade.</Text>
      )}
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
  input: {
    borderWidth: 1,
    borderColor: '#4B0082',
    backgroundColor: 'white',
    width: 200,
    padding: 8,
    borderRadius: 8,
    marginBottom: 10,
  },
  text: {
    fontSize: 16,
    color: '#4B0082',
  },
});
