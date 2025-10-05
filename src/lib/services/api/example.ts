import axios from "axios";

export const exampleApi = axios.create({
  baseURL: "",
  withCredentials: false,
});

exampleApi.interceptors.request.use(
  async (config) => {
    if (config.headers) {
      config.headers["Accept"] = "application/json";
    }
    return config;
  },
  (error) => Promise.reject(error)
);

exampleApi.interceptors.response.use(
  (response) => response,
  (error) => Promise.reject(error)
);
