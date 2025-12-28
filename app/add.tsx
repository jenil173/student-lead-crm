import { View, Text, TextInput, Button, Alert } from "react-native";
import { useState } from "react";
import { useRouter } from "expo-router";
import AsyncStorage from "@react-native-async-storage/async-storage";

export default function AddLead() {
  const router = useRouter();

  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [phone, setPhone] = useState("");
  const [course, setCourse] = useState("");

  // 🔐 Validation function
  const validateForm = () => {
    if (!name || !email || !phone || !course) {
      Alert.alert("Validation Error", "All fields are required");
      return false;
    }

    // Email regex
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(email)) {
      Alert.alert("Validation Error", "Enter a valid email address");
      return false;
    }

    // Phone number validation
    const phoneRegex = /^[0-9]{10}$/;
    if (!phoneRegex.test(phone)) {
      Alert.alert(
        "Validation Error",
        "Phone number must be 10 digits"
      );
      return false;
    }

    return true;
  };

  const saveLead = async () => {
    if (!validateForm()) return;

    const newLead = {
      id: Date.now().toString(),
      name,
      email,
      phone,
      course,
    };

    const stored = await AsyncStorage.getItem("leads");
    const leads = stored ? JSON.parse(stored) : [];

    leads.push(newLead);

    await AsyncStorage.setItem("leads", JSON.stringify(leads));

    router.replace("/");
  };

  return (
    <View style={{ padding: 20 }}>
      <Text style={{ fontSize: 22, marginBottom: 20 }}>
        Add Student Lead
      </Text>

      <TextInput
        placeholder="Name"
        value={name}
        onChangeText={setName}
        style={{ borderBottomWidth: 1, marginBottom: 15 }}
      />

      <TextInput
        placeholder="Email"
        value={email}
        onChangeText={setEmail}
        keyboardType="email-address"
        autoCapitalize="none"
        style={{ borderBottomWidth: 1, marginBottom: 15 }}
      />

      <TextInput
        placeholder="Phone"
        value={phone}
        onChangeText={setPhone}
        keyboardType="numeric"
        maxLength={10}
        style={{ borderBottomWidth: 1, marginBottom: 15 }}
      />

      <TextInput
        placeholder="Course"
        value={course}
        onChangeText={setCourse}
        style={{ borderBottomWidth: 1, marginBottom: 25 }}
      />

      <Button title="Save Lead" onPress={saveLead} />
    </View>
  );
}
