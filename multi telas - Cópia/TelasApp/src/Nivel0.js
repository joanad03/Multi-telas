import React, { useState } from 'react';
import { View, Text, TextInput, StyleSheet } from 'react-native';

export default function Nivel0() {
  const [nome, setNome] = useState('');

  return (
    <View style={styles.container}>
      <Text style={styles.title}>Nível 0</Text>
      <TextInput
        style={styles.input}
        placeholder="Escreve o teu nome"
        value={nome}
        onChangeText={setNome}
      />
      <Text style={styles.text}>
        {nome ? `Olá, ${nome}!` : 'Escreve o teu nome'}
      </Text>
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
