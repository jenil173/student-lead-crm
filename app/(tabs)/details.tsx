import { View, Text } from "react-native";
import { useLocalSearchParams } from "expo-router";
import { useEffect, useState } from "react";
import AsyncStorage from "@react-native-async-storage/async-storage";

export default function Details() {
  const { id } = useLocalSearchParams();
  const [lead, setLead] = useState<any>(null);

  useEffect(() => {
    loadLead();
  }, []);

  const loadLead = async () => {
    const data = await AsyncStorage.getItem("leads");
    if (!data) return;

    const all = JSON.parse(data);
    const found = all.find((l: any) => l.id === id);
    setLead(found);
  };

  if (!lead) {
    return (
      <View style={{ padding: 20 }}>
        <Text>Loading...</Text>
      </View>
    );
  }

  return (
    <View style={{ padding: 20 }}>
      <Text style={{ fontSize: 22, marginBottom: 10 }}>
        Student Details
      </Text>
      <Text>Name: {lead.name}</Text>
      <Text>Email: {lead.email}</Text>
      <Text>Phone: {lead.phone}</Text>
      <Text>Course: {lead.course}</Text>
    </View>
  );
}
