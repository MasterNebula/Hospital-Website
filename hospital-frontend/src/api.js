import axios from "axios";

export default axios.create({
  baseURL: process.env.REACT_APP_API_BASE_URL || "http://localhost:8081/api/hospital",
  headers: {
    "Content-Type": "application/json"
  }
});
