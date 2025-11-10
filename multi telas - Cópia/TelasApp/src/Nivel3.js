import React, { useState } from 'react';
import { View, Text, TextInput, StyleSheet } from 'react-native';

export default function Nivel3() {
  const [morada, setMorada] = useState('');

  return (
    <View style={styles.container}>
      <Text style={styles.title}>Nível 3</Text>
      <TextInput
        style={styles.input}
        placeholder="Tua morada"
        value={morada}
        onChangeText={setMorada}
      />
      {morada ? (
        <View style={styles.caixa}>
          <Text style={styles.text}>A tua morada é: {morada}</Text>
        </View>
      ) : (
        <Text style={styles.text}>Escreve a tua morada.</Text>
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
  caixa: {
    marginTop: 20,
    padding: 15,
    borderRadius: 12,
    backgroundColor: '#87CEFA',
  },
  text: {
    fontSize: 16,
    color: '#4B0082',
  },
});
