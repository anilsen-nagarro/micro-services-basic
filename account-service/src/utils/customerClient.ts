import axios from "axios";

export const getCustomer = async (id: string) => {
  const res = await axios.get(`http://customer-service:3001/customers/${id}`);
  return res.data;
};