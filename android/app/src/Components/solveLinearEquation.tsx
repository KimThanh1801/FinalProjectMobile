import React, { useState, useRef, useEffect } from 'react';
import { View, Text, StyleSheet, TextInput, Button } from 'react-native';

const SolveLinearEquation = () => {
  const [a, setA] = useState<string>('');
  const [b, setB] = useState<string>('');
  const [result, setResult] = useState<string>('');
  const [focusField, setFocusField] = useState<'a' | 'b' | null>(null);

  const aRef = useRef<TextInput>(null);
  const bRef = useRef<TextInput>(null);

  useEffect(() => {
    if (focusField === 'a') aRef.current?.focus();
    else if (focusField === 'b') bRef.current?.focus();
  }, [focusField]);

  const solveEqualLinearEquation = () => {
    const numA = parseFloat(a);
    const numB = parseFloat(b);

    if (a.trim() === '' || isNaN(numA)) {
      setResult('');
      setFocusField('a');
      return;
    }

    if (b.trim() === '' || isNaN(numB)) {
      setResult('');
      setFocusField('b');
      return;
    }

    setFocusField(null);

    if (numA === 0) {
      setResult(numB === 0 ? 'Kết quả: Phương trình có vô số nghiệm' : 'Kết quả: Phương trình vô nghiệm');
    } else {
      const x = -numB / numA;
      setResult(`Kết quả: Phương trình có nghiệm x = ${x.toFixed(2)}`);
    }
  };

  return (
    <View style={styles.container}>
      <Text style={styles.title}>Giải phương trình bậc nhất (ax + b = 0)</Text>

      <View>
        <Text>Nhập A</Text>
        <TextInput
          ref={aRef}
          style={[styles.input, focusField === 'a' && styles.errorInput]}
          placeholder="Nhập giá trị a"
          keyboardType="numeric"
          value={a}
          onChangeText={setA}
        />
        {focusField === 'a' && <Text style={styles.errorText}>Vui lòng nhập a hợp lệ</Text>}
      </View>

      <View>
        <Text>Nhập B</Text>
        <TextInput
          ref={bRef}
          style={[styles.input, focusField === 'b' && styles.errorInput]}
          placeholder="Nhập giá trị b"
          keyboardType="numeric"
          value={b}
          onChangeText={setB}
        />
        {focusField === 'b' && <Text style={styles.errorText}>Vui lòng nhập b hợp lệ</Text>}
      </View>

      <Button title="Giải phương trình" onPress={solveEqualLinearEquation} />

      {result !== '' && <Text style={styles.resultText}>{result}</Text>}
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    backgroundColor: '#ffd0d0ff',
    padding: 20,
  },
  title: {
    fontSize: 22,
    fontWeight: '700',
    color: '#003366',
    marginBottom: 20,
  },
  input: {
    width: 300,
    height: 50,
    borderWidth: 1,
    borderColor: '#99CCFF',
    borderRadius: 10,
    paddingHorizontal: 15,
    marginVertical: 8,
    backgroundColor: '#FFFFFF',
    textAlign: 'center',
    fontSize: 18,
    color: '#003366',
},

  errorInput: {
    borderColor: 'red',
  },
  errorText: {
    color: 'red',
    textAlign: 'center',
    marginBottom: 5,
  },
  resultText: {
    marginTop: 20,
    fontSize: 18,
    color: '#003366',
    fontWeight: '600',
  },
});

export default SolveLinearEquation;
