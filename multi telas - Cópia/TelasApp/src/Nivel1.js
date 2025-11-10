import React, { useState } from 'react';
import { View, Text, TextInput, StyleSheet } from 'react-native';

export default function Nivel1() {
  const [apelido, setApelido] = useState('');

  return (
    <View style={styles.container}>
      <Text style={styles.title}>Nível 1</Text>
      <TextInput
        style={styles.input}
        placeholder="Escreve o teu apelido"
        value={apelido}
        onChangeText={setApelido}
      />
      {apelido ? <Text style={styles.text}>{apelido}</Text> : null}
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#E6E6FA',
    alignItems: 'center',
    justifyContent: 'center',
    padding: 20,
  },
  title: {
    fontSize: 24,
    color: '#4B0082',
    fontWeight: 'bold',
    marginBottom: 20,
  },
  input: {
    width: '80%',
    height: 40,
    borderColor: '#4B0082',
    borderWidth: 1,
    borderRadius: 8,
    paddingHorizontal: 10,
    backgroundColor: '#FFF',
    color: '#4B0082',
  },
  text: {
    marginTop: 15,
    fontSize: 18,
    color: '#4B0082',
    fontWeight: 'bold',
  },
});
