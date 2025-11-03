import React, { useEffect, useState, useRef } from "react";
import { TextInput, View, Text, Button, ScrollView, StyleSheet } from "react-native";
import { RadioButton } from "react-native-paper";

const Calculator = () => {
    const [num1, setNum1] = useState('');
    const [num2, setNum2] = useState('');
    const [result, setResult] = useState('');
    const [large, setLarge] = useState('');
    const [operation, setOperation] = useState('+');
    const [focusField, setFocusField] = useState<'a' | 'b' | null>(null);

    const aRef = useRef<TextInput>(null);
    const bRef = useRef<TextInput>(null);

    useEffect(() => {
        if (focusField === 'a') aRef.current?.focus();
        else if (focusField === 'b') bRef.current?.focus();
    }, [focusField]);

    const calculate = () => {
        const numA = parseFloat(num1);
        const numB = parseFloat(num2);
        if (num1.trim() === '' || isNaN(numA)) {
            setResult('');
            setLarge('');
            setFocusField('a');
            return;
        }
        if (num2.trim() === '' || isNaN(numB)) {
            setResult('');
            setLarge('');
            setFocusField('b');
            return;
        }

        let res: number;
        switch (operation) {
            case '+': res = numA + numB; break;
            case '-': res = numA - numB; break;
            case '*': res = numA * numB; break;
            case '/':
                if (numB === 0) {
                    setResult('Không thể chia cho 0');
                    setLarge('');
                    return;
                }
                res = numA / numB;
                break;
            default:
                setResult('Phép toán không hợp lệ');
                setLarge('');
                return;
        }

        setResult('Kết quả: ' + res.toFixed(2));

        if (numA > numB) setLarge(`Số A lớn hơn số B: ${numA}`);
        else if (numA < numB) setLarge(`Số B lớn hơn số A: ${numB}`);
        else setLarge(`Hai số bằng nhau: ${numA}`);
    };

    const operations = ['+', '-', '*', '/'];

    return (
        <View style={styles.container}>
            <Text style={styles.title}>Thực hiện phép toán</Text>

            <TextInput
                ref={aRef}
                placeholder="Vui lòng nhập số thứ nhất"
                value={num1}
                onChangeText={(text) => {
                    setNum1(text);
                    if (focusField === 'a') setFocusField(null);
                }}
                keyboardType="numeric"
                style={styles.input}
            />
            {focusField === 'a' && <Text style={styles.errorText}>Vui lòng nhập num1 hợp lệ</Text>}

            <TextInput
                ref={bRef}
                placeholder="Vui lòng nhập số thứ hai"
                value={num2}
                onChangeText={(text) => {
                    setNum2(text);
                    if (focusField === 'b') setFocusField(null);
                }}
                keyboardType="numeric"
                style={styles.input}
            />
            {focusField === 'b' && <Text style={styles.errorText}>Vui lòng nhập num2 hợp lệ</Text>}

            <Text style={styles.label}>Chọn phép toán:</Text>
            <RadioButton.Group onValueChange={setOperation} value={operation}>
                {operations.map(op => (
                    <View key={op} style={styles.radioRow}>
                        <RadioButton value={op} />
                        <Text style={styles.radioText}>{op}</Text>
                    </View>
                ))}
            </RadioButton.Group>

            <Button title="Tính toán" onPress={calculate} />

            {result !== '' && <Text style={styles.result}>{result}</Text>}
            {large !== '' && <Text style={styles.result}>{large}</Text>}
        </View>
    );
};

const styles = StyleSheet.create({
    container: {
        padding: 20,
    },
    title: {
        fontSize: 18,
        marginBottom: 12,
    },
    input: {
        borderWidth: 1,
        borderColor: '#aaa',
        padding: 8,
        marginVertical: 8,
        borderRadius: 6,
    },
    errorText: {
        color: 'red',
        marginBottom: 4,
    },
    label: {
        marginTop: 12,
        fontSize: 16,
    },
    radioRow: {
        flexDirection: 'row',
        alignItems: 'center',
    },
    radioText: {
        fontSize: 16,
    },
    result: {
        marginTop: 12,
        fontSize: 16,
        fontWeight: 'bold',
    },
});

export default Calculator;
