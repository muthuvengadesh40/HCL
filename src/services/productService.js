import API from "./api";

export const getProducts = () => {
  return API.get("/products");
};

export const addProduct = (data) => {
  return API.post("/products", data);
};