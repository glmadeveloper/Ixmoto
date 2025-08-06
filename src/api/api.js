import axios from "axios";
const baseAPI = axios.create({
  baseURL: process.env.REACT_APP_API_BASE_URL,
});
export default baseAPI;
