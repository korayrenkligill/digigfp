import { FILEAPI } from "./api";

export const createFile = async (file) => {
  try {
    const response = await FILEAPI.post("/fileupload", file, {
      headers: {
        "Content-Type": "multipart/form-data",
        Accept: "application/json",
      },
    });
    console.log("Upload response:", response.data);
    return response;
  } catch (err) {
    console.log("❌ File upload error detayları:");
    console.log("Status:", err.response?.status);
    console.log("Data:", err.response?.data);
    console.log("Request URL:", err.config?.url);
    console.log("Request Data:", err.config?.data);
    console.log("Headers:", err.config?.headers);
    throw err;
  }
};

export const getFiles = async () => {
  try {
    const response = await FILEAPI.get("/fileupload");
    return response;
  } catch (err) {
    console.log("Login error:", err);
    throw err;
  }
};

export const getFileMy = async () => {
  try {
    const response = await FILEAPI.get("/fileupload/my");
    return response;
  } catch (err) {
    console.log("Login error:", err);
    throw err;
  }
};

export const deleteFile = async (id) => {
  try {
    const response = await FILEAPI.delete(`/fileupload/${id}`);
    return response;
  } catch (err) {
    console.log("Login error:", err);
    throw err;
  }
};

export const fileView = async (id) => {
  try {
    const response = await FILEAPI.get(`/fileupload/${id}/view`, {
      responseType: "blob", // <-- Bu önemli
    });
    return response;
  } catch (err) {
    console.log("File view error:", err);
    throw err;
  }
};
