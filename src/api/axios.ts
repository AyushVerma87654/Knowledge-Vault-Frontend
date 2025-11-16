import axios from "axios";

const instance = axios.create({
  baseURL: "https://knowledge-vault-backend.onrender.com",
});

export default instance;
