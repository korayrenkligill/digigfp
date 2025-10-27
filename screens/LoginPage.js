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
import { useRef, useState } from "react";
import { useLanguage } from "../context/LanguageContext";
import { login, profile } from "../api/authService";
import { useSetAtom } from "jotai";
import { authAtom } from "../App";

export default function LoginPage({ navigation }) {
  const passwordInputRef = useRef(null);

  const { t } = useLanguage();

  const [account, setAccount] = useState({
    email: "",
    password: "",
  });

  const setAuth = useSetAtom(authAtom);

  const handleSubmit = async () => {
    if (!account.email || !account.password) {
      alert(t("login.incorrectCredentials"));
      return;
    }
    await login(account)
      .then(async (res) => {
        alert(t("login.loginCompleted"));
        if (res) {
          await profile()
            .then((_res) => {
              setAuth(_res.data);
            })
            .catch((err) => console.log(err));
        }
      })
      .catch((err) => {
        alert(t("login.loginFailed"));
        console.log(err);
      });
  };

  return (
    <TouchableWithoutFeedback onPress={Keyboard.dismiss}>
      <SafeAreaView style={styles.container}>
        <Image
          style={{
            width: "100%",
            height: "120%",
            resizeMode: "cover",
            position: "absolute",
            top: 0,
            left: 0,
            opacity: 0.5,
          }}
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
          <View style={styles.inputContainer}>
            <FontAwesome name="at" size={16} color="#9f9fa9" />
            <TextInput
              keyboardType="email-address"
              textContentType="emailAddress"
              autoCapitalize="none"
              returnKeyType="next"
              value={account.email}
              onChangeText={(email) => setAccount({ ...account, email })}
              onSubmitEditing={() => passwordInputRef.current.focus()}
              style={styles.input}
              placeholder={t("login.email")}
            />
          </View>
          <View style={styles.inputContainer}>
            <MaterialIcons name="password" size={16} color="#9f9fa9" />
            <TextInput
              ref={passwordInputRef}
              value={account.password}
              onChangeText={(password) => setAccount({ ...account, password })}
              autoCapitalize="none"
              autoCorrect={false}
              textContentType="password"
              returnKeyType="done"
              secureTextEntry
              style={styles.input}
              placeholder={t("login.password")}
            />
          </View>
          <TouchableOpacity style={styles.button} onPress={handleSubmit}>
            <Text style={styles.buttonText}>{t("login.loginButton")}</Text>
          </TouchableOpacity>

          <TouchableOpacity
            onPress={() => {
              navigation.navigate("forgotpassword");
            }}
          >
            <Text
              style={{
                color: "#fff",
                fontSize: 16,
                fontWeight: "bold",
                textAlign: "center",
              }}
            >
              {t("login.forgotPassword")}
            </Text>
          </TouchableOpacity>
          <Text style={{ color: "#ccc", fontSize: 16, textAlign: "center" }}>
            {t("login.or")}
          </Text>
          <View
            style={{
              flexDirection: "row",
              justifyContent: "center",
              alignItems: "center",
              gap: 4,
            }}
          >
            <Text
              style={{
                color: "#fff",
                fontSize: 16,
              }}
            >
              {t("login.noAccount")}
            </Text>
            <TouchableOpacity onPress={() => navigation.navigate("register")}>
              <Text
                style={{
                  color: "#fff",
                  fontSize: 16,
                  fontWeight: "bold",
                }}
              >
                {t("login.register")}
              </Text>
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
  input: {
    flex: 1,
    fontSize: 16,
    color: "#27272a",
    paddingVertical: 16,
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
  secondaryLink: {
    color: "#fff",
    fontSize: 16,
  },
  link: {
    color: "#fff",
    fontSize: 16,
  },
});
