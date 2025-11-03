import { StyleSheet, Text, View } from "react-native"

const Layout = () => {

    return (
        <View style={styles.container}>
            <View style={styles.textfirst}>
                <Text style = {{color:'#fff'}}>Text 1</Text>
            </View>
            <View style={styles.textSecond}>
                <Text style = {{color:'#fff'}} >Text 2</Text>
            </View>
        </View>
    )
}

const styles = StyleSheet.create({
    container: {
        flex: 1,
        padding: 10,
        flexDirection:'row',
    },

    textfirst: {
        flex: 1,
        backgroundColor: "#ffd0d0ff",
        alignItems: 'center',
        marginBottom: 10,
        justifyContent: 'center',
    },
    textSecond: {
        flex: 1,
        backgroundColor: 'red',
        alignItems: 'center',
        justifyContent: 'center',

    }
}

)

export default Layout;