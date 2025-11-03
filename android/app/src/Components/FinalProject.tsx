import React, { useState } from "react";
import {
  View,
  Text,
  TextInput,
  TouchableOpacity,
  StyleSheet,
  Modal,
} from "react-native";

function FinalProject() {
  const [name, setName] = useState("");
  const [number, setNumber] = useState("");
  const [search, setSearch] = useState("");
  const [contacts, setContacts] = useState<{ name: string; number: string }[]>([]);
  const [editIndex, setEditIndex] = useState<number | null>(null);
  const [modalVisible, setModalVisible] = useState(false);
  const [modalMessage, setModalMessage] = useState("");

  const handleNumberChange = (text: string) => {
    let newText = text.replace(/[^0-9]/g, "");
    if (newText.length === 1 && newText[0] !== "0") {
      newText = "0";
    }
    if (newText.length > 10) {
      newText = newText.slice(0, 10);
    }
    setNumber(newText);
  };

  const showSuccess = (message: string) => {
    setModalMessage(message);
    setModalVisible(true);
    setTimeout(() => setModalVisible(false), 1500);
  };

  const handleAddOrEdit = () => {
    if (name.trim() === "" || number.trim() === "") {
      setModalMessage("⚠️ Vui lòng nhập đầy đủ tên và số điện thoại!");
      setModalVisible(true);
      setTimeout(() => setModalVisible(false), 1500);
      return;
    }

    const phoneRegex = /^0\d{9}$/;
    if (!phoneRegex.test(number)) {
      setModalMessage("❌ Số điện thoại phải có 10 chữ số và bắt đầu bằng số 0!");
      setModalVisible(true);
      setTimeout(() => setModalVisible(false), 1500);
      return;
    }

    if (editIndex !== null) {
      const updatedContacts = [...contacts];
      updatedContacts[editIndex] = { name, number };
      setContacts(updatedContacts);
      setEditIndex(null);
      showSuccess("✅ Cập nhật thành công!");
    } else {
      setContacts([...contacts, { name, number }]);
      showSuccess("✅ Thêm thành công!");
    }

    setName("");
    setNumber("");
  };

  const handleEdit = (index: number) => {
    const contact = contacts[index];
    setName(contact.name);
    setNumber(contact.number);
    setEditIndex(index);
  };

  const handleDelete = (index: number) => {
    const newContacts = contacts.filter((_, i) => i !== index);
    setContacts(newContacts);
    showSuccess("🗑️ Đã xóa liên hệ!");
  };

  const filteredContacts = contacts.filter(
    (c) =>
      c.name.toLowerCase().includes(search.toLowerCase()) ||
      c.number.includes(search)
  );

  return (
    <View style={styles.container}>
      <Text style={styles.title}>📱 DANH BẠ</Text>

      <TextInput
        style={styles.input}
        placeholder="Tên"
        value={name}
        onChangeText={setName}
      />

      <TextInput
        style={styles.input}
        placeholder="Số điện thoại (10 chữ số, bắt đầu bằng 0)"
        keyboardType="numeric"
        value={number}
        onChangeText={handleNumberChange}
      />

      <TouchableOpacity style={styles.button} onPress={handleAddOrEdit}>
        <Text style={styles.buttonText}>
          {editIndex !== null ? "CẬP NHẬT" : "THÊM"}
        </Text>
      </TouchableOpacity>

      <TextInput
        style={styles.search}
        placeholder="Tìm kiếm theo tên hoặc số..."
        value={search}
        onChangeText={setSearch}
      />

      {filteredContacts.map((item, index) => (
        <View key={index} style={styles.item}>
          <View style={styles.contactLeft}>
            <Text style={styles.chatIcon}>💬</Text>
            <View>
              <Text style={styles.name}>{item.name}</Text>
              <Text style={styles.phone}>{item.number}</Text>
            </View>
          </View>
          <View style={styles.actions}>
            <TouchableOpacity onPress={() => handleEdit(index)}>
              <Text style={styles.edit}>✏️</Text>
            </TouchableOpacity>
            <TouchableOpacity onPress={() => handleDelete(index)}>
              <Text style={styles.delete}>🗑️</Text>
            </TouchableOpacity>
          </View>
        </View>
      ))}

      {/* ✅ Modal thông báo ở giữa màn hình */}
      <Modal transparent visible={modalVisible} animationType="fade">
        <View style={styles.modalContainer}>
          <View style={styles.modalBox}>
            <Text style={styles.modalText}>{modalMessage}</Text>
          </View>
        </View>
      </Modal>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    padding: 20,
    paddingTop: 60,
    backgroundColor: "#fff",
  },
  title: {
    fontSize: 24,
    fontWeight: "bold",
    textAlign: "center",
    color: "#d0008f",
    marginBottom: 20,
  },
  input: {
    borderWidth: 1,
    borderColor: "#d0008f",
    borderRadius: 15,
    padding: 10,
    marginBottom: 10,
    backgroundColor: "#ffe4e0",
  },
  search: {
    borderWidth: 1,
    borderColor: "#d0008f",
    borderRadius: 15,
    padding: 8,
    marginBottom: 10,
    backgroundColor: "#fff",
  },
  button: {
    backgroundColor: "#d0008f",
    padding: 12,
    borderRadius: 20,
    alignItems: "center",
    marginBottom: 10,
  },
  buttonText: {
    color: "white",
    fontWeight: "bold",
  },
  item: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    backgroundColor: "#ffe6f0",
    borderRadius: 20,
    paddingVertical: 10,
    paddingHorizontal: 15,
    marginBottom: 10,
    shadowColor: "#000",
    shadowOpacity: 0.1,
    shadowRadius: 5,
    elevation: 2,
  },
  contactLeft: {
    flexDirection: "row",
    alignItems: "center",
    gap: 10,
  },
  chatIcon: {
    fontSize: 20,
    color: "#d0008f",
  },
  name: {
    fontWeight: "bold",
    color: "#d0008f",
    fontSize: 16,
  },
  phone: {
    color: "#666",
    fontSize: 14,
    marginTop: 2,
  },
  actions: {
    flexDirection: "row",
    gap: 10,
  },
  edit: {
    fontSize: 18,
  },
  delete: {
    fontSize: 18,
  },
  modalContainer: {
    flex: 1,
    justifyContent: "center",
    alignItems: "center",
    backgroundColor: "rgba(0,0,0,0.3)",
  },
  modalBox: {
    backgroundColor: "white",
    borderRadius: 15,
    padding: 25,
    alignItems: "center",
    elevation: 5,
  },
  modalText: {
    fontSize: 18,
    fontWeight: "bold",
    color: "green",
    textAlign: "center",
  },
});

export default FinalProject;
