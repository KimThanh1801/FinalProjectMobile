// Child.tsx
import { TextInput, View, Text, StyleSheet } from "react-native";

type Props = {
    name: string;
    setName: (value: string) => void;
    age: number;
    setAge: (value: number) => void;
};

const Child = ({ name, setName, age, setAge }: Props) => {
    return (
        <View style={styles.childContainer}>
            <Text style={styles.info}>
                Hiển thị thông tin của cha truyền từ con: {name} & {age}
            </Text>
            <TextInput
                style={styles.input}
                placeholder="Vui lòng nhập tên mới"
                value={name}
                onChangeText={setName}
            />
            <TextInput
                style={styles.input}
                placeholder="Vui lòng nhập tuổi mới"
                value={age === 0 ? "" : age.toString()}
                onChangeText={text => setAge(Number(text) || 0)}
                keyboardType="numeric"
            />

        </View>
    );
};

export default Child;

const styles = StyleSheet.create({
    childContainer: {
        marginTop: 25,
        padding: 18,
        borderRadius: 15,
        backgroundColor: "#E8F4F8",
        shadowColor: "#000",
        shadowOffset: { width: 0, height: 2 },
        shadowOpacity: 0.1,
        shadowRadius: 4,
        elevation: 3,
    },
    info: {
        marginBottom: 12,
        fontSize: 17,
        fontWeight: "600",
        color: "#1E3A8A",
        textAlign: "center",
    },
    input: {
        borderWidth: 1,
        borderColor: "#90CAF9",
        borderRadius: 10,
        paddingVertical: 10,
        paddingHorizontal: 12,
        marginBottom: 12,
        backgroundColor: "#FFFFFF",
        fontSize: 15,
        color: "#333",
    },
});
