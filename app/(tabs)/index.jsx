// Import necessary modules
import React, { useState } from 'react';
import { View, Text, TextInput, Button, StyleSheet, ScrollView } from 'react-native';

const InterestCalculatorApp = () => {
  const [principal, setPrincipal] = useState('');
  const [rate, setRate] = useState('');
  const [time, setTime] = useState('');
  const [simpleInterest, setSimpleInterest] = useState(null);
  const [compoundInterest, setCompoundInterest] = useState(null);

  const calculateInterest = () => {
    const P = parseFloat(principal);
    const R = parseFloat(rate) / 100;
    const T = parseFloat(time);

    if (!isNaN(P) && !isNaN(R) && !isNaN(T)) {
      // Calculate Simple Interest
      const SI = P * R * T;
      setSimpleInterest(SI.toFixed(2));

      // Calculate Compound Interest (compounded annually)
      const CI = P * Math.pow(1 + R, T) - P;
      setCompoundInterest(CI.toFixed(2));
    } else {
      alert('Please enter valid numbers for all fields.');
    }
  };

  const resetFields = () => {
    setPrincipal('');
    setRate('');
    setTime('');
    setSimpleInterest(null);
    setCompoundInterest(null);
  };

  return (
    <ScrollView contentContainerStyle={styles.container}>
      <Text style={styles.header}>Interest Calculator</Text>

      <TextInput
        style={styles.input}
        placeholder="Principal Amount (P)"
        keyboardType="numeric"
        value={principal}
        onChangeText={setPrincipal}
      />

      <TextInput
        style={styles.input}
        placeholder="Annual Interest Rate (%)"
        keyboardType="numeric"
        value={rate}
        onChangeText={setRate}
      />

      <TextInput
        style={styles.input}
        placeholder="Time (Years)"
        keyboardType="numeric"
        value={time}
        onChangeText={setTime}
      />

      <Button title="Calculate" onPress={calculateInterest} />

      {simpleInterest !== null && compoundInterest !== null && (
        <View style={styles.resultsContainer}>
          <Text style={styles.resultText}>Simple Interest: ${simpleInterest}</Text>
          <Text style={styles.resultText}>Compound Interest: ${compoundInterest}</Text>
        </View>
      )}

      <Button title="Reset" color="red" onPress={resetFields} />
    </ScrollView>
  );
};

const styles = StyleSheet.create({
  container: {
    flexGrow: 1,
    padding: 20,
    backgroundColor: '#f5f5f5',
    alignItems: 'center',
    justifyContent: 'center',
  },
  header: {
    fontSize: 24,
    fontWeight: 'bold',
    marginBottom: 20,
  },
  input: {
    width: '100%',
    height: 50,
    borderColor: '#ccc',
    borderWidth: 1,
    borderRadius: 5,
    marginBottom: 15,
    paddingHorizontal: 10,
    backgroundColor: '#fff',
  },
  resultsContainer: {
    marginVertical: 20,
    alignItems: 'center',
  },
  resultText: {
    fontSize: 18,
    marginVertical: 5,
  },
});

export default InterestCalculatorApp;
