import axios from "axios";

// 🔗 Replace with your actual backend base URL
export default axios.create({
  baseURL: "http://localhost:8080", // Spring Boot runs here
});
