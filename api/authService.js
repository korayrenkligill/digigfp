import { API } from "./api";

import AsyncStorage from "@react-native-async-storage/async-storage";

const TOKEN_KEY = "accessToken";

export const register = async (user) => {
  try {
    const response = await API.post("/users/register", user);
    return response;
  } catch (err) {
    console.log("❌ Register error detayları:");
    console.log("Status:", err.response?.status);
    console.log("Data:", err.response?.data);
    console.log("Request URL:", err.config?.url);
    console.log("Request Data:", err.config?.data);
    throw err;
  }
};

export const login = async (user) => {
  try {
    const response = await API.post("/users/login", user);
    const token = response.data.token;
    await AsyncStorage.setItem(TOKEN_KEY, token);
    console.log("Token:", token);
    return token;
  } catch (err) {
    console.log("❌ Login error detayları:");
    console.log("Status:", err.response?.status);
    console.log("Data:", err.response?.data);
    console.log("Request URL:", err.config?.url);
    console.log("Request Data:", err.config?.data);
    throw err;
  }
};

export const getToken = async () => {
  return await AsyncStorage.getItem(TOKEN_KEY);
};

export const logout = async () => {
  await AsyncStorage.removeItem(TOKEN_KEY);
};

export const forgotPassword = async (email) => {
  try {
    const response = await API.post("/users/forgot-password", { email });
    return response;
  } catch (err) {
    console.log("Login error:", err);
    throw err;
  }
};

export const resetPassword = async (email, otp, newPassword) => {
  try {
    const response = await API.post("/users/reset-password", {
      email,
      otp,
      newPassword,
    });
    return response;
  } catch (err) {
    console.log("Login error:", err);
    throw err;
  }
};

export const profile = async () => {
  try {
    const response = await API.get("/users/profile");
    return response;
  } catch (err) {
    console.log("Login error:", err);
    throw err;
  }
};

export const updateProfile = async (user) => {
  try {
    const response = await API.put("/users/profile", user);
    return response;
  } catch (err) {
    console.log("Login error:", err);
    throw err;
  }
};

export const changePassword = async (oldPassword, newPassword) => {
  try {
    const response = await API.put("/users/change-password", {
      oldPassword,
      newPassword,
    });
    return response;
  } catch (err) {
    console.log("Login error:", err);
    throw err;
  }
};

export const users = async () => {
  try {
    const response = await API.get("/users");
    return response;
  } catch (err) {
    console.log("Login error:", err);
    throw err;
  }
};

export const user = async (id) => {
  try {
    const response = await API.get(`/users/${id}`);
    return response;
  } catch (err) {
    console.log("Login error:", err);
    throw err;
  }
};

export const updateUser = async (id, user) => {
  try {
    const response = await API.put(`/users/${id}`, user);
    return response;
  } catch (err) {
    console.log("Login error:", err);
    throw err;
  }
};

export const deleteUser = async (id) => {
  try {
    const response = await API.delete(`/users/${id}`);
    return response;
  } catch (err) {
    console.log("Login error:", err);
    throw err;
  }
};

export const addPoint = async (id, point = 5) => {
  console.log("TESTTTTTTTTTT");
  console.log(id, point);
  try {
    const response = await API.post(`/users/${id}/add-point`, {
      point: point,
    });
    return response;
  } catch (err) {
    console.log("Login error:", err);
    throw err;
  }
};
