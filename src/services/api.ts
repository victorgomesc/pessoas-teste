import axios from "axios";

const api = axios.create({
  baseURL: "http://localhost:5217/api/v1/pessoas"
});

export default api;