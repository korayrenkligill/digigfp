import React, { useEffect, useState } from "react";
import {
  View,
  Text,
  TouchableOpacity,
  SafeAreaView,
  Alert,
  Image,
  ScrollView,
  Platform,
} from "react-native";
import { LinearGradient } from "expo-linear-gradient";
import Navbar from "../components/Navbar";
import * as ImagePicker from "expo-image-picker";
import MaterialCommunityIcons from "@expo/vector-icons/MaterialCommunityIcons";
import MaterialIcons from "@expo/vector-icons/MaterialIcons";
import { useLanguage } from "../context/LanguageContext";
import { logout, updateProfile } from "../api/authService";
import { createFile, fileView } from "../api/fileUploadService";
import { useAtom } from "jotai";
import { authAtom } from "../App";
import { blobToBase64 } from "../utils/blobToBase64";
import { getPairs } from "../utils/storage";

const Profile = ({ navigation }) => {
  const { t } = useLanguage();

  const [profileImage, setProfileImage] = useState(null);
  const [gallery, setGallery] = useState([]);

  const [auth, setAuth] = useAtom(authAtom);

  useEffect(() => {
    loadProfileImage();
  }, []);

  const loadProfileImage = async () => {
    if (auth?.profileImage) {
      try {
        const response = await fileView(auth.profileImage);
        const base64 = await blobToBase64(response.data);
        setProfileImage(base64); // ← Direkt URI olarak veriyoruz
      } catch (error) {
        console.error("Profil resmi yükleme hatası:", error);
      }
    }
  };

  const handleLogout = async () => {
    await logout();
    setAuth(null);
  };

  const selectImage = () => {
    Alert.alert(t("profile.profileImage"), t("profile.chooseImageOption"), [
      { text: t("profile.camera"), onPress: pickFromCamera },
      { text: t("profile.chooseFromGallery"), onPress: pickFromGallery },
      { text: t("profile.cancel"), style: "cancel" },
    ]);
  };

  const pickFromCamera = async () => {
    const permissionResult = await ImagePicker.requestCameraPermissionsAsync();
    if (!permissionResult.granted) {
      Alert.alert(
        t("profile.permissionRequired"),
        t("profile.cameraPermission")
      );
      return;
    }
    const result = await ImagePicker.launchCameraAsync({
      allowsEditing: true,
      aspect: [1, 1],
      quality: 1,
    });
    if (!result.canceled) {
      setProfileImage(result.assets[0].uri);
      await uploadImage(result.assets[0]);
    }
  };

  const pickFromGallery = async () => {
    const permissionResult =
      await ImagePicker.requestMediaLibraryPermissionsAsync();
    if (!permissionResult.granted) {
      Alert.alert(
        t("profile.permissionRequired"),
        t("profile.galleryPermission")
      );
      return;
    }
    const result = await ImagePicker.launchImageLibraryAsync({
      allowsEditing: true,
      aspect: [1, 1],
      quality: 1,
    });
    if (!result.canceled) {
      setProfileImage(result.assets[0].uri);
      await uploadImage(result.assets[0]);
    }
  };

  const uploadImage = async (imageAsset) => {
    try {
      const formData = new FormData();
      formData.append("file", {
        uri:
          Platform.OS === "ios"
            ? imageAsset.uri.replace("file://", "")
            : imageAsset.uri,
        type: "image/jpeg",
        name: "profile-photo.jpg",
      });

      console.log("Gönderilen FormData:", formData);

      const response = await createFile(formData);
      if (response.data) {
        // Profil güncelleme işlemi
        const updateData = {
          name: auth.name,
          university: auth.university || "",
          phoneNumber: auth.phoneNumber || "",
          profileImage: response.data._id,
        };

        const profileResponse = await updateProfile(updateData);
        if (profileResponse.data) {
          // Auth state'ini güncelle
          setAuth((prev) => ({
            ...prev,
            profileImage: response.data._id,
          }));
          Alert.alert(t("profile.success"), t("profile.photoUploadSuccess"));
        }
      }
    } catch (error) {
      console.error("Fotoğraf yükleme hatası detayları:", {
        message: error.message,
        response: error.response?.data,
        status: error.response?.status,
        headers: error.response?.headers,
        config: error.config,
      });

      let errorMessage = t("profile.photoUploadError");
      if (error.response?.data?.message) {
        errorMessage = error.response.data.message;
      } else if (error.message === "Network Error") {
        errorMessage =
          "Sunucuya bağlanılamadı. Lütfen internet bağlantınızı kontrol edin.";
      }

      Alert.alert(t("profile.error"), errorMessage);
    }
  };

  useEffect(() => {
    const load = async () => {
      const saved = await getPairs();
      setGallery(saved); // örnek state: const [gallery, setGallery] = useState([]);
    };
    load();
  }, []);
  return (
    <SafeAreaView style={{ flex: 1 }}>
      <Navbar />
      <ScrollView style={{ flex: 1, padding: 16, gap: 8 }}>
        <TouchableOpacity
          onPress={selectImage}
          style={{
            flexDirection: "row",
            alignItems: "center",
            marginBottom: 20,
            gap: 16,
          }}
        >
          {profileImage ? (
            <Image
              source={{ uri: profileImage }}
              style={{
                width: 80,
                height: 80,
                borderRadius: 40,
              }}
            />
          ) : (
            <View
              style={{
                width: 80,
                height: 80,
                borderRadius: 40,
                backgroundColor: "#ccc",
                justifyContent: "center",
                alignItems: "center",
              }}
            >
              <MaterialCommunityIcons
                name="file-image-plus"
                size={32}
                color="white"
              />
            </View>
          )}
          <View>
            <Text
              style={{
                color: "#27272a",
                fontSize: 22,
                fontWeight: "bold",
              }}
            >
              {auth.name}
            </Text>
            <Text
              style={{
                color: "#27272a",
                fontSize: 16,
              }}
            >
              {auth.email}
            </Text>
          </View>
        </TouchableOpacity>

        <TouchableOpacity onPress={handleLogout} style={{ width: "100%" }}>
          <LinearGradient
            colors={["#00a63e", "#006045"]}
            start={{ x: 0, y: 0 }}
            end={{ x: 1, y: 1 }}
            style={{
              padding: 16,
              borderRadius: 8,
              flexDirection: "row",
              alignItems: "center",
              flexWrap: "wrap",
              gap: 8,
            }}
          >
            <MaterialIcons name="logout" size={22} color="white" />
            <Text
              style={{
                color: "white",
                fontSize: 22,
                fontWeight: "bold",
              }}
            >
              {t("profile.signOut")}
            </Text>
          </LinearGradient>
        </TouchableOpacity>

        {gallery.length > 0 ? (
          <View style={{ marginTop: 20 }}>
            <Text
              style={{
                fontSize: 22,
                fontWeight: "bold",
                color: "#27272a",
                marginBottom: 16,
              }}
            >
              {t("profile.gallery") || "Dönüşüm Galerim"}
            </Text>

            <View
              style={{
                marginBottom: 24,
              }}
            >
              {gallery.map((pair, index) => (
                <LinearGradient
                  key={index}
                  colors={["#f0f9ff", "#e0f2fe"]}
                  start={{ x: 0, y: 0 }}
                  end={{ x: 1, y: 1 }}
                  style={{
                    marginBottom: 16,
                    borderRadius: 16,
                    padding: 16,
                    shadowColor: "#000",
                    shadowOffset: { width: 0, height: 2 },
                    shadowOpacity: 0.1,
                    shadowRadius: 4,
                    elevation: 3,
                  }}
                >
                  <View
                    style={{
                      flexDirection: "row",
                      justifyContent: "space-between",
                      marginBottom: 12,
                    }}
                  >
                    <View
                      style={{ flexDirection: "row", alignItems: "center" }}
                    >
                      <MaterialCommunityIcons
                        name="star"
                        size={18}
                        color="#eab308"
                      />
                      <Text
                        style={{
                          marginLeft: 4,
                          fontWeight: "bold",
                          color: "#27272a",
                        }}
                      >
                        +5 {t("profile.points") || "Puan"}
                      </Text>
                    </View>
                  </View>

                  <View
                    style={{
                      flexDirection: "row",
                      justifyContent: "space-between",
                    }}
                  >
                    <View style={{ alignItems: "center", width: "48%" }}>
                      <Text
                        style={{
                          marginBottom: 8,
                          color: "#64748b",
                          fontSize: 14,
                        }}
                      >
                        {t("profile.before") || "Öncesi"}
                      </Text>
                      <Image
                        source={{ uri: pair.previous }}
                        style={{
                          width: "100%",
                          height: 80,
                          objectFit: "contain",
                          borderRadius: 8,
                        }}
                        resizeMode="cover"
                      />
                    </View>

                    <View
                      style={{ justifyContent: "center", alignItems: "center" }}
                    >
                      <MaterialIcons
                        name="arrow-forward"
                        size={24}
                        color="rgba(0, 150, 64,1)"
                      />
                    </View>

                    <View style={{ alignItems: "center", width: "48%" }}>
                      <Text
                        style={{
                          marginBottom: 8,
                          color: "#64748b",
                          fontSize: 14,
                        }}
                      >
                        {t("profile.after") || "Sonrası"}
                      </Text>
                      <Image
                        source={{ uri: pair.next }}
                        style={{
                          width: "100%",
                          height: 80,
                          objectFit: "contain",
                          borderRadius: 8,
                        }}
                        resizeMode="cover"
                      />
                    </View>
                  </View>
                </LinearGradient>
              ))}
            </View>
          </View>
        ) : (
          <View style={{ marginTop: 20, alignItems: "center", padding: 20 }}>
            <MaterialIcons name="collections" size={60} color="#cbd5e1" />
            <Text
              style={{
                marginTop: 16,
                fontSize: 18,
                color: "#64748b",
                textAlign: "center",
              }}
            >
              {t("profile.noGalleryItems") ||
                "Henüz fotoğraf dönüşümü eklemediniz."}
            </Text>
            <Text
              style={{
                marginTop: 8,
                fontSize: 14,
                color: "#94a3b8",
                textAlign: "center",
              }}
            >
              {t("profile.addTransformation") ||
                "Önceki ve sonraki fotoğraflarınızı ekleyerek dönüşümlerinizi kaydedin ve 5 puan kazanın!"}
            </Text>
          </View>
        )}
      </ScrollView>
    </SafeAreaView>
  );
};

export default Profile;
