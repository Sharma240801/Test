import React, { useState } from "react";
import {
  View,
  Text,
  TextInput,
  Image,
  TouchableOpacity,
  StyleSheet,
  Alert,
  ActivityIndicator,
  KeyboardAvoidingView,
  ScrollView,
  Platform,
  Dimensions,
} from "react-native";

const SAVE_URL = "https://dev3.xicomtechnologies.com/xttest/savedata.php";

const { width: SCREEN_WIDTH } = Dimensions.get("window");

export default function DetailFormScreen({ route, navigation }) {
  const { image } = route.params;

  const [firstName, setFirstName] = useState("");
  const [lastName, setLastName] = useState("");
  const [email, setEmail] = useState("");
  const [phone, setPhone] = useState("");
  const [loading, setLoading] = useState(false);

  const dotEmailRegex =
    /^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/;

  const validate = () => {
    if (!firstName || !lastName || !email || !phone) {
      Alert.alert("Error", "All fields are required.");
      return false;
    }

    if (!dotEmailRegex.test(email)) {
      Alert.alert("Error", "Please enter a valid email.");
      return false;
    }

    if (phone.length !== 10 || isNaN(phone)) {
      Alert.alert("Error", "Phone number must be 10 digits.");
      return false;
    }

    return true;
  };

  const submitForm = async () => {
    if (!validate()) return;

    const filename = image.substring(image.lastIndexOf("/") + 1);

    const formData = new FormData();
    formData.append("first_name", firstName);
    formData.append("last_name", lastName);
    formData.append("email", email);
    formData.append("phone", phone);
    formData.append("user_image", {
      uri: image,
      type: "image/jpeg",
      name: filename,
    });

    setLoading(true);
    const response = await fetch(SAVE_URL, { method: "POST", body: formData });
    setLoading(false);

    const result = await response.json();

    Alert.alert("Response", result.message || "Success", [
      {
        text: "OK",
        onPress: () => {
          if (result.status === "success") navigation.navigate("Images");
        },
      },
    ]);
  };

  return (
    <KeyboardAvoidingView
      style={{ flex: 1 }}
      behavior={Platform.OS === "ios" ? "padding" : undefined}
    >
      <ScrollView contentContainerStyle={styles.container} showsVerticalScrollIndicator={false}>
        <Image source={{ uri: image }} style={styles.previewImage} />

        {loading && <ActivityIndicator size="large" />}

        <TextInput
          style={styles.input}
          placeholder="First Name"
          onChangeText={setFirstName}
        />

        <TextInput
          style={styles.input}
          placeholder="Last Name"
          onChangeText={setLastName}
        />

        <TextInput
          style={styles.input}
          placeholder="Email"
          onChangeText={setEmail}
          keyboardType="email-address"
        />

        <TextInput
          style={styles.input}
          placeholder="Phone"
          onChangeText={setPhone}
          keyboardType="numeric"
        />

        <TouchableOpacity onPress={submitForm} style={styles.button}>
          <Text style={styles.buttonText}>Submit</Text>
        </TouchableOpacity>
      </ScrollView>
    </KeyboardAvoidingView>
  );
}

const styles = StyleSheet.create({
  container: {
    padding: SCREEN_WIDTH * 0.05,
  },

  previewImage: {
    width: "100%",
    height: SCREEN_WIDTH * 0.55,
    borderRadius: 12,
    marginBottom: 20,
  },

  input: {
    borderWidth: 1,
    borderColor: "#999",
    padding: SCREEN_WIDTH * 0.04,
    borderRadius: 10,
    marginBottom: 12,
    fontSize: SCREEN_WIDTH * 0.045,
  },

  button: {
    backgroundColor: "black",
    paddingVertical: SCREEN_WIDTH * 0.045,
    borderRadius: 10,
    marginTop: 10,
  },

  buttonText: {
    color: "white",
    fontSize: SCREEN_WIDTH * 0.045,
    fontWeight: "bold",
    textAlign: "center",
  },
});
