import axios from "axios";

const API = axios.create({
 baseURL: "https://code-reviewer-ai-onmh.onrender.com/",
});

export default API;