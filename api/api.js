import axios from "axios";
import AsyncStorage from "@react-native-async-storage/async-storage";

// Normal JSON istekleri için
const API = axios.create({
  baseURL: "http://217.18.210.4:5001",
  headers: {
    Accept: "*/*",
    "Content-Type": "application/json",
  },
});

// Dosya yüklemeleri için (Content-Type elle yazılmamalı)
const FILEAPI = axios.create({
  baseURL: "http://217.18.210.4:5001",
  headers: {
    Accept: "*/*",
    // ⚠️ "Content-Type" yazma! Axios FormData varsa kendisi ekleyecek.
  },
});

// Ortak token interceptor
const attachToken = async (config) => {
  const token = await AsyncStorage.getItem("accessToken");
  if (token) {
    config.headers.Authorization = `Bearer ${token}`;
  }

  console.log(
    `[AXIOS ${
      config.headers["Content-Type"]?.includes("multipart") ? "FILE" : "JSON"
    } REQUEST]`
  );
  console.log("URL:", config.baseURL + config.url);
  console.log("Method:", config.method.toUpperCase());
  console.log("Headers:", config.headers);

  return config;
};

API.interceptors.request.use(attachToken);
FILEAPI.interceptors.request.use(attachToken);

export { API, FILEAPI };
