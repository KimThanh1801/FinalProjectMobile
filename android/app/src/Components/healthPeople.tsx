import React, { useEffect, useRef, useState } from "react";
import { Button, TextInput, View, StyleSheet } from "react-native";
import { Text } from "react-native-paper";

const HealthPeople = () => {
  const [weight, setWeight] = useState('');
  const [height, setHeight] = useState('');
  const [result, setResult] = useState('');
  const [colorBg, setColorBg] = useState('#fff');
  const [focusField, setFocusField] = useState<'a' | 'b' | null>(null);

  const aRef = useRef<TextInput>(null);
  const bRef = useRef<TextInput>(null);

  useEffect(() => {
    if (focusField === 'a') aRef.current?.focus();
    else if (focusField === 'b') bRef.current?.focus();
  }, [focusField]);

  const calculateBMI = () => {
    const numWeight = parseFloat(weight);
    const numHeight = parseFloat(height);

    if (weight.trim() === '' || isNaN(numWeight) || numWeight <= 0) {
      setResult('');
      setFocusField('a');
      return;
    }

    if (height.trim() === '' || isNaN(numHeight) || numHeight <= 0) {
      setResult('');
      setFocusField('b');
      return;
    }

    const heightMeters = numHeight / 100;
    const bmi = numWeight / (heightMeters * heightMeters);

    let healthStatus = '';
    let backgroundColor = '';
    if (bmi < 18.5) {
      healthStatus = 'Underweight';
      backgroundColor = '#1E90FF';
    } else if (bmi < 25) {
      healthStatus = 'Normal';
      backgroundColor = '#00B050';
    } else if (bmi < 30) {
      healthStatus = 'Overweight';
      backgroundColor = '#FFA500';
    } else {
      healthStatus = 'Obese';
      backgroundColor = '#FF0000';
    }

    setResult(`Your BMI is: ${bmi.toFixed(2)} - ${healthStatus}`);
    setColorBg(backgroundColor);
    setFocusField(null);
  };

  const resetAll = () => {
    setWeight('');
    setHeight('');
    setResult('');
    setColorBg('#fff');
    setFocusField(null);
  };

  return (
    <View style={styles.container}>
      <Text style={styles.title}>Your BMI Calculator</Text>

      <View style={styles.inputContainer}>
        <Text style={styles.label}>Weight (kg)</Text>
        <TextInput
          ref={aRef}
          style={styles.input}
          placeholder="Enter weight"
          value={weight}
          keyboardType="numeric"
          onChangeText={(text) => {
            setWeight(text);
            if (text.trim() !== '') setFocusField(null);
          }}
        />
        {focusField === 'a' && (
          <Text style={styles.errorText}>Please enter a valid weight</Text>
        )}
      </View>

      <View style={styles.inputContainer}>
        <Text style={styles.label}>Height (cm)</Text>
        <TextInput
          ref={bRef}
          style={styles.input}
          placeholder="Enter height"
          value={height}
          keyboardType="numeric"
          onChangeText={(text) => {
            setHeight(text);
            if (text.trim() !== '') setFocusField(null);
          }}
        />
        {focusField === 'b' && (
          <Text style={styles.errorText}>Please enter a valid height</Text>
        )}
      </View>

      <View style={styles.buttonContainer}>
        <Button title="Calculate BMI" onPress={calculateBMI} />
      </View>

      <View style={[styles.resultContainer, { backgroundColor: colorBg }]}>
        {result !== '' && <Text style={styles.resultText}>{result}</Text>}
      </View>

      <View style={styles.buttonContainer}>
        <Button title="Reset" color="#888" onPress={resetAll} />
      </View>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    padding: 20,
    backgroundColor: '#f5f5f5',
    flex: 1,
  },
  title: {
    fontSize: 22,
    fontWeight: 'bold',
    marginBottom: 20,
    textAlign: 'center',
    color: '#333',
  },
  inputContainer: {
    marginBottom: 15,
  },
  label: {
    fontSize: 16,
    marginBottom: 5,
    color: '#555',
  },
  input: {
    borderWidth: 1,
    borderColor: '#ccc',
    padding: 10,
    borderRadius: 8,
    backgroundColor: '#fff',
  },
  errorText: {
    color: 'red',
    marginTop: 5,
    fontSize: 14,
  },
  buttonContainer: {
    marginVertical: 10,
  },
  resultContainer: {
    padding: 20,
    borderRadius: 10,
    alignItems: 'center',
    marginTop: 20,
  },
  resultText: {
    fontSize: 18,
    fontWeight: '500',
    color: '#fff',
  },
});

export default HealthPeople;
