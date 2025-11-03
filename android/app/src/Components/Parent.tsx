// Parent.tsx
import { useState } from "react";
import { TextInput, View, StyleSheet } from "react-native";
import Child from "./Child";

function Parent() {
    const [name, setName] = useState<string>("");
    const [age, setAge] = useState<number>(0);

    return (
        <View style={styles.container}>
            <TextInput
                style={styles.input}
                placeholder="Vui lòng nhập tên"
                value={name}
                onChangeText={setName}
            />
            <TextInput
                style={styles.input}
                placeholder="Vui lòng nhập tuổi"
                value={age === 0 ? "" : age.toString()}
                onChangeText={text => setAge(Number(text) || 0)}
                keyboardType="numeric"
            />

            <Child name={name} setName={setName} age={age} setAge={setAge} />
        </View>
    );
}

export default Parent;

const styles = StyleSheet.create({
    container: {
        flex: 1,
        padding: 20,
        backgroundColor: "#ffd0d0ff",
    },
    input: {
        borderWidth: 1,
        borderColor: "#ccc",
        borderRadius: 8,
        padding: 10,
        marginBottom: 15,
        backgroundColor: "#fff",
    },
});
