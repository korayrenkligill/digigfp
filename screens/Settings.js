import React, { useState } from "react";
import {
  View,
  Text,
  StyleSheet,
  Modal,
  TouchableOpacity,
  SafeAreaView,
  ScrollView,
} from "react-native";
// Daha önce oluşturduğunuz LanguageContext'ı import edin:
import { useLanguage } from "../context/LanguageContext";
import Navbar from "../components/Navbar";
import MaterialIcons from "@expo/vector-icons/MaterialIcons";

const Ayarlar = () => {
  const { language, setLanguage, t } = useLanguage();
  const [modalVisible, setModalVisible] = useState(false);

  const languages = [
    { code: "en", label: "language.en" },
    { code: "tr", label: "language.tr" },
  ];

  return (
    <SafeAreaView style={styles.container}>
      <Navbar />
      <ScrollView
        style={{
          flex: 1,
          padding: 16,
        }}
      >
        <TouchableOpacity
          style={{
            backgroundColor: "rgba(0, 0, 0, 0.05)",
            padding: 16,
            borderRadius: 8,
            flexDirection: "row",
            justifyContent: "space-between",
            alignItems: "center",
          }}
          onPress={() => setModalVisible(true)}
        >
          <Text style={{ color: "#27272a", fontWeight: "bold", fontSize: 20 }}>
            {t("settings.language")}: {t(`language.${language}`)}
          </Text>
          <MaterialIcons name="language" size={20} color="rgb(113, 113, 123)" />
        </TouchableOpacity>

        <Modal
          animationType="slide"
          transparent={true}
          visible={modalVisible}
          onRequestClose={() => setModalVisible(false)}
        >
          <TouchableOpacity
            style={styles.modalOverlay}
            activeOpacity={1}
            onPressOut={() => setModalVisible(false)}
          >
            <View style={styles.modalContent}>
              <Text style={styles.modalTitle}>
                {t("settings.selectLanguage")}
              </Text>
              {languages.map((lang) => (
                <TouchableOpacity
                  key={lang.code}
                  style={styles.langOption}
                  onPress={() => {
                    setLanguage(lang.code);
                    setModalVisible(false);
                  }}
                >
                  <Text style={styles.langOptionText}>{t(lang.label)}</Text>
                </TouchableOpacity>
              ))}
            </View>
          </TouchableOpacity>
        </Modal>
      </ScrollView>
    </SafeAreaView>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  title: {
    fontSize: 20,
    fontWeight: "bold",
  },
  current: {
    marginVertical: 10,
    fontSize: 16,
  },
  button: {
    backgroundColor: "#00a63e",
    paddingVertical: 10,
    paddingHorizontal: 20,
    borderRadius: 5,
  },
  buttonText: {
    color: "white",
    fontSize: 16,
  },
  modalOverlay: {
    flex: 1,
    backgroundColor: "rgba(0,0,0,0.5)",
    justifyContent: "center",
    alignItems: "center",
  },
  modalContent: {
    backgroundColor: "white",
    width: "80%",
    borderRadius: 10,
    padding: 20,
    alignItems: "center",
  },
  modalTitle: {
    fontSize: 18,
    fontWeight: "bold",
    marginBottom: 20,
  },
  langOption: {
    paddingVertical: 10,
    width: "100%",
    borderBottomWidth: 1,
    borderBottomColor: "#ccc",
  },
  langOptionText: {
    fontSize: 16,
    textAlign: "center",
  },
});

export default Ayarlar;
