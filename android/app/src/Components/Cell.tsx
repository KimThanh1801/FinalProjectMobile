import { StyleSheet, Text, View } from "react-native";


const Cell = () => {

    const mang = Array.from({ length: 9 }, (_, i) => i + 1);
 
    const colors = [
        "#ffadad", "#ffd6a5", "#fdffb6",
        "#caffbf", "#9bf6ff", "#cf7714ff",
        "#bdb2ff", "#ffc6ff", "#cf4624ff"
    ];
    return (

        <View style={styles.container}>
            {mang.map((item, index) => (
                <View
                    key={item}
                    style={[styles.cell, { backgroundColor: colors[index] }]}
                >
                    <Text>{item}</Text>
                </View>
            ))}
        </View>
    )
}

const styles = StyleSheet.create({
    container: {
        flexDirection: "row",
        flexWrap: "wrap",
        flex: 1
    },
    cell: {
        width: "33.33%",
        height: "33.33%",
        justifyContent: "center",
        alignItems: "center",
        borderRadius: 10,
        borderWidth: 1,
        borderColor: "#333",
    },
    text: {
        fontSize: 24,
        fontWeight: "bold",
    },

})
export default Cell;