import { API } from "./api";

export const createCarbon = async (answer) => {
  const req = { answers: answer };
  try {
    const response = await API.post("/carbon-footprint", req);
    return response;
  } catch (err) {
    console.log("Carbon error:", err);
    throw err;
  }
};
