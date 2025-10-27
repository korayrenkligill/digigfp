import React, { useState } from "react";
import {
  SafeAreaView,
  StatusBar,
  Text,
  TouchableOpacity,
  View,
  Alert,
  Image,
  ScrollView,
} from "react-native";
import { LinearGradient } from "expo-linear-gradient";
import Navbar from "../components/Navbar";
import * as ImagePicker from "expo-image-picker";
import Ionicons from "@expo/vector-icons/Ionicons";
import { useLanguage } from "../context/LanguageContext";
import { createFile } from "../api/fileUploadService";
import * as FileSystem from "expo-file-system";
import axios from "axios";
import { addPoint, getToken, profile } from "../api/authService";
import { savePair } from "../utils/storage";
import { useNavigation } from "@react-navigation/native";
import { useAtom } from "jotai";
import { authAtom } from "../App";

const copyToLocal = async (uri, filename) => {
  const newPath = FileSystem.documentDirectory + filename;
  await FileSystem.copyAsync({ from: uri, to: newPath });
  return newPath;
};

const ReduceCarbon = () => {
  const { t } = useLanguage();
  const navigation = useNavigation();
  const [previousImageFile, setPreviousImageFile] = useState(null);
  const [nextImageFile, setNextImageFile] = useState(null);
  const [previousImage, setPreviousImage] = useState(null);
  const [nextImage, setNextImage] = useState(null);
  const [auth, setAuth] = useAtom(authAtom);

  const pickFromCamera = async (setImage) => {
    const permissionResult = await ImagePicker.requestCameraPermissionsAsync();
    if (!permissionResult.granted) {
      Alert.alert(
        t("reduceCarbon.cameraPermissionTitle"),
        t("reduceCarbon.cameraPermissionMessage")
      );
      return;
    }
    const result = await ImagePicker.launchCameraAsync({
      allowsEditing: false,
      quality: 1,
    });
    if (!result.canceled) {
      if (setImage === setPreviousImage) {
        setPreviousImageFile(result);
      }
      if (setImage === setNextImage) {
        setNextImageFile(result);
      }

      setImage(result.assets[0].uri);
    }
  };

  const pickFromGallery = async (setImage) => {
    const permissionResult =
      await ImagePicker.requestMediaLibraryPermissionsAsync();
    if (!permissionResult.granted) {
      Alert.alert(
        t("reduceCarbon.cameraPermissionTitle"),
        t("reduceCarbon.galleryPermissionMessage")
      );
      return;
    }
    const result = await ImagePicker.launchImageLibraryAsync({
      allowsEditing: false,
      quality: 1,
    });
    if (!result.canceled) {
      if (setImage === setPreviousImage) {
        setPreviousImageFile(result);
      }
      if (setImage === setNextImage) {
        setNextImageFile(result);
      }

      setImage(result.assets[0].uri);
    }
  };

  const handleSelectPreviousImage = () => {
    Alert.alert(
      t("reduceCarbon.previousState"),
      t("reduceCarbon.chooseImageOption"),
      [
        {
          text: t("reduceCarbon.camera"),
          onPress: () => pickFromCamera(setPreviousImage),
        },
        {
          text: t("reduceCarbon.chooseFromGallery"),
          onPress: () => pickFromGallery(setPreviousImage),
        },
        { text: t("reduceCarbon.cancel"), style: "cancel" },
      ]
    );
  };

  const handleSelectNextImage = () => {
    Alert.alert(
      t("reduceCarbon.nextState"),
      t("reduceCarbon.chooseImageOption"),
      [
        {
          text: t("reduceCarbon.camera"),
          onPress: () => pickFromCamera(setNextImage),
        },
        {
          text: t("reduceCarbon.chooseFromGallery"),
          onPress: () => pickFromGallery(setNextImage),
        },
        { text: t("reduceCarbon.cancel"), style: "cancel" },
      ]
    );
  };

  {
    /*const handleSend = async () => {
    const assetP = previousImageFile.assets[0];
    const uriP = assetP.uri;

    const fileNameP = uriP.split("/").pop();
    const matchP = /\.(\w+)$/.exec(fileNameP);
    const extP = matchP?.[1] || "jpg";
    const typeP = `image/${extP}`;

    const formDataP = new FormData();
    formDataP.append("file", {
      uriP,
      typeP,
      name: fileNameP,
    });

    await createFile(formDataP)
      .then(async (response) => {
        console.log("FILE ID: ", response.data._id);
        const previousImagefileId = response.data._id;

        const assetN = nextImageFile.assets[0];
        const uriN = assetN.uri;

        const fileNameN = uriN.split("/").pop();
        const matchN = /\.(\w+)$/.exec(fileNameN);
        const extN = matchN?.[1] || "jpg";
        const typeN = `image/${extN}`;

        const formDataN = new FormData();
        formDataN.append("file", {
          uriN,
          typeN,
          name: fileNameN,
        });
        await createFile(formDataN).then((response) => {
          console.log("FILE ID: ", response.data._id);
          const nextImagefileId = response.data._id;
        });
      })
      .catch((error) => {
        console.log(error);
      });
  };*/
  }

  const checkUser = async () => {
    const token = await getToken();
    if (token) {
      await profile()
        .then((res) => {
          setAuth(res.data);
        })
        .catch((err) => console.log(err));
    }
  };

  const handleSend = async () => {
    try {
      const assetP = previousImageFile.assets[0];
      const assetN = nextImageFile.assets[0];

      const fileNameP = `previous_${Date.now()}.jpg`;
      const fileNameN = `next_${Date.now()}.jpg`;

      const localP = await copyToLocal(assetP.uri, fileNameP);
      const localN = await copyToLocal(assetN.uri, fileNameN);

      await savePair(localP, localN);

      Alert.alert("Başarılı", "Fotoğraflar başarıyla kaydedildi");

      // İsteğe bağlı: Görselleri sıfırla
      if (auth && auth._id) await addPoint(auth._id, 5);
      checkUser();
    } catch (err) {
      console.error(err);
      Alert.alert("Hata", "Fotoğraflar kaydedilirken bir hata oluştu");
    } finally {
      setPreviousImage(null);
      setNextImage(null);
      navigation.navigate("Main");
    }
  };

  return (
    <SafeAreaView style={{ flex: 1 }}>
      <Navbar back />
      <ScrollView style={{ flex: 1, padding: 16, paddingBottom: 30 }}>
        <Text
          style={{
            color: "#27272a",
            fontSize: 16,
            textAlign: "center",
            marginBottom: 16,
          }}
        >
          {t("reduceCarbon.shareDescription")}
        </Text>
        <LinearGradient
          colors={
            previousImage
              ? ["rgba(0, 0, 0, 0.2)", "rgba(0, 0, 0, 0.4)"]
              : ["#00a63e", "#006045"]
          }
          start={{ x: 0, y: 0 }}
          end={{ x: 1, y: 1 }}
          style={{
            borderRadius: 8,
            flexDirection: "row",
            alignItems: "center",
            flexWrap: "wrap",
            gap: 8,
            marginBottom: 16,
          }}
        >
          <TouchableOpacity
            onPress={handleSelectPreviousImage}
            style={{
              flex: 1,
              padding: 16,
              alignItems: "center",
              justifyContent: "center",
            }}
          >
            {previousImage ? (
              <>
                <Text
                  style={{
                    color: "white",
                    fontWeight: "bold",
                    fontSize: 20,
                    textAlign: "center",
                    marginBottom: 8,
                  }}
                >
                  {t("reduceCarbon.previousState")}
                </Text>
                <Image
                  source={{ uri: previousImage }}
                  style={{
                    width: "100%",
                    height: 200,
                    borderRadius: 8,
                    objectFit: "contain",
                  }}
                  resizeMode="cover"
                />
              </>
            ) : (
              <Text
                style={{
                  color: "white",
                  fontWeight: "bold",
                  fontSize: 20,
                  textAlign: "center",
                }}
              >
                {t("reduceCarbon.previousState")}
              </Text>
            )}
          </TouchableOpacity>
        </LinearGradient>
        <LinearGradient
          colors={
            nextImage
              ? ["rgba(0, 0, 0, 0.2)", "rgba(0, 0, 0, 0.4)"]
              : ["#00a63e", "#006045"]
          }
          start={{ x: 0, y: 0 }}
          end={{ x: 1, y: 1 }}
          style={{
            borderRadius: 8,
            flexDirection: "row",
            alignItems: "center",
            flexWrap: "wrap",
            gap: 8,
            marginBottom: 16,
          }}
        >
          <TouchableOpacity
            onPress={handleSelectNextImage}
            style={{
              flex: 1,
              padding: 16,
              alignItems: "center",
              justifyContent: "center",
            }}
          >
            {nextImage ? (
              <>
                <Text
                  style={{
                    color: "white",
                    fontWeight: "bold",
                    fontSize: 20,
                    textAlign: "center",
                    marginBottom: 8,
                  }}
                >
                  {t("reduceCarbon.nextState")}
                </Text>
                <Image
                  source={{ uri: nextImage }}
                  style={{
                    width: "100%",
                    height: 200,
                    borderRadius: 8,
                    objectFit: "contain",
                  }}
                  resizeMode="cover"
                />
              </>
            ) : (
              <Text
                style={{
                  color: "white",
                  fontWeight: "bold",
                  fontSize: 20,
                  textAlign: "center",
                }}
              >
                {t("reduceCarbon.nextState")}
              </Text>
            )}
          </TouchableOpacity>
        </LinearGradient>
        <LinearGradient
          colors={
            !previousImage || !nextImage
              ? ["rgba(0, 0, 0, 0.2)", "rgba(0, 0, 0, 0.4)"]
              : ["#00a63e", "#006045"]
          }
          start={{ x: 0, y: 0 }}
          end={{ x: 1, y: 1 }}
          style={{
            borderRadius: 8,
            flexDirection: "row",
            alignItems: "center",
            flexWrap: "wrap",
            gap: 8,
            marginBottom: 40,
          }}
        >
          <TouchableOpacity
            onPress={handleSend}
            style={{
              flexDirection: "row",
              flex: 1,
              padding: 16,
              alignItems: "center",
              justifyContent: "center",
              gap: 8,
            }}
            disabled={!previousImage || !nextImage}
          >
            <Text
              style={{
                color: "white",
                fontWeight: "bold",
                fontSize: 20,
                textAlign: "center",
              }}
            >
              {t("reduceCarbon.send")}
            </Text>
            <Ionicons name="send" size={20} color="white" />
          </TouchableOpacity>
        </LinearGradient>
      </ScrollView>
      <StatusBar barStyle="auto" />
    </SafeAreaView>
  );
};

export default ReduceCarbon;
