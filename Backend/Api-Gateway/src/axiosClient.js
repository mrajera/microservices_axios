// axiosClient.js

import axios from "axios";
import { encrypt } from "./encryption.js";

const axiosClient = axios.create();
axiosClient.interceptors.request.use(
  (config) => {
    console.log(
      `Sending ${config.method?.toUpperCase()} request to ${config.url}`
    );
    if (config.data) {
      config.data = encrypt(JSON.stringify(config.data))
        
    }
    // config.headers["Content-Type"] = "application/json";

    return config;
  }
);

export default axiosClient;