import React, { useState } from "react";
import { View, TextInput, StyleSheet } from "react-native";
import RNPickerSelect from "react-native-picker-select";
import FontAwesome from "@expo/vector-icons/FontAwesome";

const countryCodes = [
  { label: "🇹🇷 Türkiye (+90)", value: "+90" },
  { label: "🇺🇸 ABD (+1)", value: "+1" },
  { label: "🇬🇧 İngiltere (+44)", value: "+44" },
  { label: "🇫🇷 Fransa (+33)", value: "+33" },
  { label: "🇩🇪 Almanya (+49)", value: "+49" },
];

const PhoneInput = ({ value, onChange }) => {
  const [countryCode, setCountryCode] = useState("+90");
  const [phoneNumber, setPhoneNumber] = useState("");

  const handlePhoneChange = (text) => {
    setPhoneNumber(text);
    onChange(`${countryCode}${text}`); // Tam telefon numarasını üst componente gönder
  };

  return (
    <View style={styles.inputContainer}>
      <FontAwesome name="phone" size={16} color="#9f9fa9" />
      <RNPickerSelect
        onValueChange={(value) => setCountryCode(value)}
        items={countryCodes}
        value={countryCode}
        style={pickerStyles}
      />
      <TextInput
        style={styles.input}
        placeholder="Telefon Numaranız"
        keyboardType="phone-pad"
        value={phoneNumber}
        onChangeText={handlePhoneChange}
      />
    </View>
  );
};

const styles = StyleSheet.create({
  inputContainer: {
    flexDirection: "row",
    alignItems: "center",
    backgroundColor: "#fff",
    borderRadius: 8,
    padding: 8,
    gap: 4,
  },
  input: {
    flex: 1,
    fontSize: 16,
    color: "#27272a",
  },
});

const pickerStyles = {
  inputIOS: {
    fontSize: 16,
    padding: 10,
    borderWidth: 1,
    borderColor: "gray",
    borderRadius: 5,
    marginBottom: 10,
  },
  inputAndroid: {
    fontSize: 16,
    padding: 10,
    borderWidth: 1,
    borderColor: "gray",
    borderRadius: 5,
    marginBottom: 10,
  },
};

export default PhoneInput;
