import API from "./api";

export const placeOrder = (data) => {
  return API.post("/orders", data);
};

export const getOrders = () => {
  return API.get("/orders");
};