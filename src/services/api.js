import axios from "axios";

const api = axios.create({
  baseURL: "https://remotive.com/api",
});

export default api;
