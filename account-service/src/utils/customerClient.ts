import axios from "axios";
import { config } from '../config';

export const getCustomer = async (id: string) => {
  const res = await axios.get(`${config.customerServiceUrl}/customers/${id}`);
  return res.data;
};