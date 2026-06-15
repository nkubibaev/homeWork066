import axios from "axios";

const axiosApi = axios.create({
    baseURL: "https://calorie-tracker-1b9fa-default-rtdb.europe-west1.firebasedatabase.app",
});

export default axiosApi;