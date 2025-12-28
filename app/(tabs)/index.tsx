import {
  View,
  Text,
  FlatList,
  Button,
  TouchableOpacity,
  Alert,
} from "react-native";
import { useEffect, useState } from "react";
import { useRouter } from "expo-router";
import AsyncStorage from "@react-native-async-storage/async-storage";

type Lead = {
  id: string;
  name: string;
  email: string;
  phone: string;
  course: string;
};

export default function Home() {
  const router = useRouter();
  const [leads, setLeads] = useState<Lead[]>([]);

  useEffect(() => {
    loadLeads();
  }, []);

  const loadLeads = async () => {
    const data = await AsyncStorage.getItem("leads");
    if (data) {
      setLeads(JSON.parse(data));
    }
  };

  // 🗑️ DELETE WITH CONFIRMATION
  const confirmDelete = (id: string) => {
    Alert.alert(
      "Delete Lead",
      "Are you sure you want to delete this student?",
      [
        { text: "Cancel", style: "cancel" },
        { text: "Delete", style: "destructive", onPress: () => deleteLead(id) },
      ]
    );
  };

  const deleteLead = async (id: string) => {
    const updatedLeads = leads.filter((lead) => lead.id !== id);
    setLeads(updatedLeads);
    await AsyncStorage.setItem("leads", JSON.stringify(updatedLeads));
  };

  return (
    <View style={{ padding: 20 }}>
      <Button title="Add Student Lead" onPress={() => router.push("/add")} />

      <FlatList
        data={leads}
        keyExtractor={(item) => item.id}
        ListEmptyComponent={<Text>No leads added yet.</Text>}
        renderItem={({ item }) => (
          <TouchableOpacity
            onPress={() =>
              router.push({
                pathname: "/details",
                params: { id: item.id },
              })
            }
          >
            <View
              style={{
                padding: 12,
                marginVertical: 10,
                borderWidth: 1,
                borderRadius: 8,
              }}
            >
              <Text>Name: {item.name}</Text>
              <Text>Email: {item.email}</Text>

              <View style={{ marginTop: 8 }}>
                <Button
                  title="Delete"
                  color="red"
                  onPress={() => confirmDelete(item.id)}
                />
              </View>
            </View>
          </TouchableOpacity>
        )}
      />
    </View>
  );
}
