import React, { useState, useRef } from "react";
import {
  View,
  Text,
  StatusBar,
  SafeAreaView,
  StyleSheet,
  TextInput,
  Image,
  TouchableOpacity,
  KeyboardAvoidingView,
  Platform,
  TouchableWithoutFeedback,
  Keyboard,
} from "react-native";
import FontAwesome from "@expo/vector-icons/FontAwesome";
import MaterialIcons from "@expo/vector-icons/MaterialIcons";
import FontAwesome5 from "@expo/vector-icons/FontAwesome5";
import IntlPhoneInput from "react-native-intl-phone-input";
import { useLanguage } from "../context/LanguageContext";
import { register } from "../api/authService";

export default function RegisterPage({ navigation }) {
  const nameInputRef = useRef(null);
  const surnameInputRef = useRef(null);
  const emailInputRef = useRef(null);
  const passwordInputRef = useRef(null);
  const universityInputRef = useRef(null);
  const phoneInputRef = useRef(null);

  const { t } = useLanguage();

  const [account, setAccount] = useState({
    name: "",
    surname: "",
    email: "",
    password: "",
    university: "",
    phone: "",
  });

  const onChangeText = ({
    dialCode,
    unmaskedPhoneNumber,
    phoneNumber,
    isVerified,
  }) => {
    setAccount({ ...account, phone: `${dialCode}${unmaskedPhoneNumber}` });
  };

  const handleSubmit = async () => {
    const _account = {
      name: `${account.name} ${account.surname}`,
      email: account.email,
      password: account.password,
      university: account.university,
      phoneNumber: account.phone,
    };
    console.log(_account);
    await register(_account)
      .then((res) => {
        alert(t("register.registrationCompleted"));
        navigation.navigate("login");
        console.log(res.data);
      })
      .catch((err) => {
        alert(t("register.registrationFailed"));
        console.log(err);
      })
      .finally(() => console.log("finally"));
  };

  return (
    <TouchableWithoutFeedback onPress={Keyboard.dismiss}>
      <SafeAreaView style={styles.container}>
        <Image
          style={styles.backgroundImage}
          source={{
            uri: "https://i.pinimg.com/736x/80/a7/f6/80a7f65d0337d44257018c821918b077.jpg",
          }}
        />
        <Text style={styles.title}>
          DigiGFP <FontAwesome5 name="plus" size={28} color="#fff" />
        </Text>
        <KeyboardAvoidingView
          behavior={Platform.OS === "ios" ? "padding" : "height"}
          keyboardVerticalOffset={Platform.OS === "ios" ? 20 : 20}
          style={styles.form}
        >
          <View
            style={{
              flexDirection: "row",
              gap: 10,
            }}
          >
            {/* Name Input */}
            <View style={styles.doubleInputContainer}>
              <FontAwesome5 name="user-alt" size={16} color="#9f9fa9" />
              <TextInput
                ref={nameInputRef}
                value={account.name}
                onChangeText={(name) => setAccount({ ...account, name })}
                style={styles.input}
                placeholder={t("register.firstName")}
                returnKeyType="next"
                onSubmitEditing={() => surnameInputRef.current.focus()}
              />
            </View>

            {/* Surname Input */}
            <View style={styles.doubleInputContainer}>
              <FontAwesome5 name="user-alt" size={16} color="#9f9fa9" />
              <TextInput
                ref={surnameInputRef}
                value={account.surname}
                onChangeText={(surname) => setAccount({ ...account, surname })}
                style={styles.input}
                placeholder={t("register.lastName")}
                returnKeyType="next"
                onSubmitEditing={() => emailInputRef.current.focus()}
              />
            </View>
          </View>

          {/* Email Input */}
          <View style={styles.inputContainer}>
            <FontAwesome name="at" size={16} color="#9f9fa9" />
            <TextInput
              ref={emailInputRef}
              keyboardType="email-address"
              textContentType="emailAddress"
              autoCapitalize="none"
              value={account.email}
              onChangeText={(email) => setAccount({ ...account, email })}
              style={styles.input}
              placeholder={t("register.email")}
              returnKeyType="next"
              onSubmitEditing={() => passwordInputRef.current.focus()}
            />
          </View>

          {/* Şifre Input */}
          <View style={styles.inputContainer}>
            <MaterialIcons name="password" size={16} color="#9f9fa9" />
            <TextInput
              ref={passwordInputRef}
              value={account.password}
              onChangeText={(password) => setAccount({ ...account, password })}
              autoCapitalize="none"
              autoCorrect={false}
              textContentType="password"
              returnKeyType="next"
              secureTextEntry
              style={styles.input}
              placeholder={t("register.password")}
              onSubmitEditing={() => confirmPasswordInputRef.current.focus()}
            />
          </View>

          {/* Üniversite Input */}
          <View style={styles.inputContainer}>
            <FontAwesome5 name="school" size={16} color="#9f9fa9" />
            <TextInput
              ref={universityInputRef}
              value={account.university}
              onChangeText={(university) =>
                setAccount({ ...account, university })
              }
              style={styles.input}
              placeholder={t("register.university")}
              returnKeyType="next"
              onSubmitEditing={() => phoneInputRef.current.focus()}
            />
          </View>

          {/* Telefon Numarası Input */}
          <View
            style={{
              flexDirection: "row",
              alignItems: "center",
              backgroundColor: "#fff",
              borderRadius: 8,
              gap: 4,
            }}
          >
            <IntlPhoneInput
              ref={phoneInputRef}
              onChangeText={onChangeText}
              defaultCountry="TR"
              renderAction={() => <Text></Text>}
              containerStyle={{
                padding: 8,
                margin: 0,
              }}
              returnKeyType="done"
            />
          </View>

          {/* Kayıt Ol Butonu */}
          <TouchableOpacity style={styles.button} onPress={handleSubmit}>
            <Text style={styles.buttonText}>
              {t("register.registerButton")}
            </Text>
          </TouchableOpacity>

          {/* Giriş Yap Linki */}
          <View style={styles.footer}>
            <Text style={styles.secondaryText}>
              {t("register.alreadyHaveAccount")}
            </Text>
            <TouchableOpacity onPress={() => navigation.navigate("login")}>
              <Text style={styles.link}>{t("register.login")}</Text>
            </TouchableOpacity>
          </View>
        </KeyboardAvoidingView>

        <StatusBar barStyle="auto" />
      </SafeAreaView>
    </TouchableWithoutFeedback>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#016630",
    justifyContent: "center",
    gap: 7,
  },
  backgroundImage: {
    width: "100%",
    height: "120%",
    resizeMode: "cover",
    position: "absolute",
    top: 0,
    left: 0,
    opacity: 0.5,
  },
  title: {
    color: "#fff",
    fontSize: 32,
    fontWeight: "900",
    textAlign: "center",
    marginBottom: 16,
  },
  form: {
    gap: 10,
    marginLeft: 48,
    marginRight: 48,
  },
  inputContainer: {
    flexDirection: "row",
    alignItems: "center",
    backgroundColor: "#fff",
    borderRadius: 8,
    paddingHorizontal: 16,
    gap: 4,
  },
  doubleInputContainer: {
    flex: 1,
    flexDirection: "row",
    alignItems: "center",
    backgroundColor: "#fff",
    borderRadius: 8,
    paddingHorizontal: 16,
    gap: 4,
  },
  input: {
    flex: 1,
    fontSize: 16,
    color: "#27272a",
    paddingVertical: 16,
  },
  phoneContainer: {
    width: "100%",
    backgroundColor: "#fff",
    borderRadius: 8,
  },
  textContainer: {
    backgroundColor: "#fff",
    borderRadius: 8,
    paddingVertical: 8,
  },
  codeText: {
    fontSize: 16,
    color: "#27272a",
  },
  button: {
    backgroundColor: "#00a63e",
    borderRadius: 8,
    padding: 12,
    alignItems: "center",
  },
  buttonText: {
    color: "#fff",
    fontSize: 16,
    fontWeight: "bold",
  },
  footer: {
    flexDirection: "row",
    justifyContent: "center",
    alignItems: "center",
    gap: 4,
  },
  secondaryText: {
    color: "#fff",
    fontSize: 16,
  },
  link: {
    color: "#fff",
    fontSize: 16,
    fontWeight: "bold",
  },
});
