import React, { useState, useRef, useEffect } from "react";
import { StyleSheet, TextInput, View } from "react-native";
import { Button, RadioButton, Text } from "react-native-paper";

const CalculatorCopy = () => {
    const operations = ['+', '-', '*', '/'];

    const [num1, setNum1] = useState('');
    const [num2, setNum2] = useState('');
    const [result, setResult] = useState('');
    const [operation, setOperation] = useState('+');
    const [focusField, setFocusField] = useState<'a' | 'b' | null>(null);
    const [large, setLarge] = useState('');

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
            setFocusField('a');
            return;
        }

        if (num2.trim() === '' || isNaN(numB)) {
            setResult('');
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
                    return;
                }
                res = numA / numB;
                break;
            default:
                setResult('Phép toán không hợp lệ');
                return;
        }
        setResult('Kết quả là ' + res.toFixed(2));
        if (numA > numB) setLarge(`Số A lớn hơn số B: ${numA}`);
        else if (numA < numB) setLarge(`Số B lớn hơn số A: ${numB}`);
        else setLarge(`Hai số bằng nhau: ${numA}`);
    };

    return (
        <View style={styles.container}>
            <Text>Thực hiện tính toán</Text>

            <TextInput
                style={styles.input}

                ref={aRef}
                placeholder="Vui lòng nhập số thứ nhất"
                value={num1}
                onChangeText={(text) => {
                    setNum1(text);
                    if (focusField === 'a') setFocusField(null);
                }}
                keyboardType="numeric"
            />
            {focusField === 'a' && <Text>Vui lòng nhập số thứ nhất hợp lệ</Text>}

            <TextInput
                style={styles.input}
                ref={bRef}
                placeholder="Vui lòng nhập số thứ hai"
                value={num2}
                onChangeText={(text) => {
                    setNum2(text);
                    if (focusField === 'b') setFocusField(null);
                }}
                keyboardType="numeric"
            />
            {focusField === 'b' && <Text>Vui lòng nhập số thứ hai hợp lệ</Text>}

            <RadioButton.Group onValueChange={setOperation} value={operation}>
                {operations.map((op) => (
                    <View key={op}>
                        <RadioButton value={op} />
                        <Text>{op}</Text>
                    </View>
                ))}
            </RadioButton.Group>

            <Button onPress={calculate}>
                Tính Toán
            </Button>

            {result !== '' && <Text>{result}</Text>}
            {large !== '' && <Text>{large}</Text>}
        </View>
    );
};
const styles = StyleSheet.create({
    container: {
        flex: 1,
        backgroundColor: '#ffd0d0ff',
    },
    input: {
        padding: 10,
        width: 300,
        height: 50,
        borderWidth: 1,
        borderBlockColor: '#e72323ff',
        marginBottom: 20,
        borderRadius: 10,
        marginTop: 10,

    }
})
export default CalculatorCopy;
