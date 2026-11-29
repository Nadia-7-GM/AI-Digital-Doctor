import axios from "axios";

const API_URL =
  process.env.NEXT_PUBLIC_API_URL ||
  "http://127.0.0.1:8000";

console.log("API BASE URL:", API_URL);

const api = axios.create({
  baseURL: API_URL,
  headers: {
    "Content-Type": "application/json",
  },
});

api.interceptors.request.use((config) => {
  const token =
    typeof window !== "undefined"
      ? localStorage.getItem("access_token")
      : null;

  console.log(
    "API REQUEST:",
    `${config.baseURL}${config.url}`
  );

  console.log("TOKEN EXISTS:", !!token);

  if (token) {
    config.headers.Authorization = `Bearer ${token}`;
  }

  return config;
});

export default api;


// import axios from "axios";

// const api = axios.create({
//   baseURL: process.env.NEXT_PUBLIC_API_URL,
//   headers: {
//     "Content-Type": "application/json",
//   },
// });

// // Automatically attach JWT token to every request
// api.interceptors.request.use((config) => {
//   const token = localStorage.getItem("access_token");


//   console.log("API REQUEST:", config.url);
//   console.log("TOKEN EXISTS:", !!token);
//   if (token) {
//     config.headers.Authorization = `Bearer ${token}`;
//   }

//   return config;
// });

// export default api;