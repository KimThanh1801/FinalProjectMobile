import { StyleSheet, Text, View, Image, FlatList, TouchableOpacity } from "react-native";

const Product = () => {
  const data = [
    { id: 1, name: "Sushi", price: 15, image: require("../assets/susi.jpg") },
    { id: 2, name: "Bún bò", price: 25, image: require("../assets/7.jpg") },
    { id: 3, name: "Lẩu", price: 30, image: require("../assets/8.jpg") },
    { id: 4, name: "SuShi*2", price: 12, image: require("../assets/5.jpg") },
    { id: 5, name: "Ăn vặt", price: 45, image: require("../assets/6.jpg") },
    { id: 6, name: "Xiên bẩn", price: 60, image: require("../assets/4.jpg") },
    { id: 7, name: "Thịt bò", price: 35, image: require("../assets/11.jpg") },
    { id: 8, name: "Cá kho", price: 28, image: require("../assets/9.jpg") },
    { id: 9, name: "Mì ly", price: 8, image: require("../assets/mi.jpg") },
  ];

  const renderItem = ({item}) => (
    <View style={styles.card}>
      <Image source={item.image} style={styles.image} />
      <Text style={styles.name}>{item.name}</Text>
      <Text style={styles.price}>{item.price} $</Text>
      <TouchableOpacity style={styles.button}>
        <Text style={styles.buttonText}>Mua</Text>
      </TouchableOpacity>
    </View>
  );

  return (
    <FlatList
      data={data}
      renderItem={renderItem}
      keyExtractor={(item) => item.id.toString()}
      numColumns={3}
      columnWrapperStyle={styles.row}
      contentContainerStyle={styles.container}
      showsVerticalScrollIndicator={false}
    />
  );
};

export default Product;

const styles = StyleSheet.create({
  container: {
    padding: 10,
    backgroundColor: "#f4f6f8",
  },
  row: {
    justifyContent: "space-between",
    marginBottom: 12,
  },
  card: {
    width: "30%",
    backgroundColor: "#fff",
    alignItems: "center",
    paddingVertical: 10,
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    elevation: 3,
  },
  image: {
    width: 70,
    height: 70,
    borderRadius: 10,
    marginBottom: 8,
  },
  name: {
    fontSize: 13,
    fontWeight: "600",
    color: "#333",
    textAlign: "center",
    marginBottom: 4,
  },
  price: {
    fontSize: 12,
    color: "#888",
    marginBottom: 6,
  },
  button: {
    backgroundColor: "#ff6347",
    paddingVertical: 5,
    paddingHorizontal: 15,
    borderRadius: 8,
  },
  buttonText: {
    color: "#fff",
    fontWeight: "bold",
    fontSize: 12,
  },
});
