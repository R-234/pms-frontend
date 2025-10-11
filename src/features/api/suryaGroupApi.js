import axios from "axios";

const API_BASE_URL = process.env.REACT_APP_API_BASE_URL ;

const apiMainPage = axios.create({
  baseURL: API_BASE_URL,
  withCredentials: true,
});

export const suryaGroupApi = {
  login: (data) => apiMainPage.post("/user/login", data),
  getOtp: (data) => apiMainPage.post("/user/get-otp", data),
  veirfyLoginOtp: (data) => apiMainPage.post("/user/get-login-token", data),
  loginByOtp: (data) => apiMainPage.post("/user/login-with-otp", data),
  getResetOtp: (data) => apiMainPage.post("/user/get-reset-otp", data),
  verifyResetOtp: (data) => apiMainPage.post("/user/verify-reset-otp", data),
  passwordReset: (data) => apiMainPage.post("/user/reset-password", data),
};