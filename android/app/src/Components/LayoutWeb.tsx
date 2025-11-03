import { StyleSheet, Text, View } from "react-native";

const LayoutWeb = () => {
    return (
        <View style={styles.container}>
            <View style={[styles.section, { backgroundColor: "#ccc" }]}>
                <Text style={styles.text}>Header</Text>
            </View>
            <View style={[styles.section, { backgroundColor: "#51d5efff", flex: 3 }]}>
                <Text style={styles.text}>Content</Text>
            </View>
            <View style={[styles.section, { backgroundColor: "#ccc" }]}>
                <Text style={styles.text}>Footer</Text>
            </View>
        </View>
    );
};



const styles = StyleSheet.create({
    container: {
        flex: 1,
        flexDirection:"row",
    },
    section: {
        flex: 1,
        alignItems: "center",
        justifyContent: "center",
        
    },
    text: {
        color: "#fff",
        fontSize: 22,
        
    },
});

export default LayoutWeb;
