import { StyleSheet, Text, View, Image, Button, ScrollView } from "react-native";
type ProductProps = {
  id: number;
  name: string;
  price: number;
  image: any;
};

const ProductCopy = ({id,name ,price,image}:ProductProps) => {


  return (
    <ScrollView contentContainerStyle={styles.container}>
        <View key={id} style={styles.card}>
          <Image source={image} style={styles.image} />
          <Text style={styles.name}>{name}</Text>
          <Text style={styles.price}>{price} $</Text>

          <View style={styles.button}>
            <Text style={styles.buttonText}>Mua</Text>
          </View>
        </View>
    </ScrollView>
  );
};

export default ProductCopy;

const styles = StyleSheet.create({
  container: {
    flex:1,
    flexDirection: "row",
    flexWrap: "wrap",
    justifyContent: "space-between",
    padding: 10,
  },
  card: {
    width: "30%",
    backgroundColor: "#fff",
    marginBottom: 5,
    borderRadius: 10,
    alignItems: "center",
    elevation: 3,
    padding: 8,
  },
  image: {
    width: 80,
    height: 80,
    borderRadius: 10,
    marginBottom: 8,
  },
  name: {
    fontSize: 14,
    fontWeight: "600",
    marginBottom: 4,
    textAlign: "center",
  },
  price: {
    fontSize: 13,
    color: "#333",
    marginBottom: 6,
  },
  button: {
    backgroundColor: "#ff7f50",
    paddingVertical: 5,
    paddingHorizontal: 16,
    borderRadius: 8,
  },
  buttonText: {
    color: "#fff",
    fontWeight: "bold",
  },
});
