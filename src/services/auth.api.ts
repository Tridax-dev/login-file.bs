import axios from "axios";

export const registerUser = (data: {
  email: string;
  fullName: string;
  phone: string;
  password: string;
}) => {
  return axios.post("/auth/register", data);
};

export const verifyOtp = (data: {
  ref: string;
  otp: string;
}) => {
  return axios.post("/auth/verify-otp", data);
};
