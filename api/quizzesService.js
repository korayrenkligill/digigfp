import { API } from "./api";

export const createQuizzes = async (quiz) => {
  try {
    const response = await API.post("/quizzes", quiz);
    return response;
  } catch (err) {
    console.log("Login error:", err);
    throw err;
  }
};

export const quizzes = async () => {
  try {
    const response = await API.get("/quizzes");
    return response;
  } catch (err) {
    console.log("Login error:", err);
    throw err;
  }
};

export const quizzesWithId = async (id) => {
  try {
    const response = await API.get(`/quizzes/${id}`);
    return response;
  } catch (err) {
    console.log("Login error:", err);
    throw err;
  }
};

export const updateQuizzes = async (id, quiz) => {
  try {
    const response = await API.put(`/quizzes/${id}`, quiz);
    return response;
  } catch (err) {
    console.log("Login error:", err);
    throw err;
  }
};

export const deleteQuizzes = async (id) => {
  try {
    const response = await API.delete(`/quizzes/${id}`);
    return response;
  } catch (err) {
    console.log("Login error:", err);
    throw err;
  }
};
