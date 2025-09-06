import axios from "axios";
import { toast } from "react-toastify";

const api = axios.create({
    baseURL: 'http://localhost:5000',
    withCredentials: true,
})

//Request Interceptor

api.interceptors.request.use((config) => {
    return config
},
(error) => Promise.reject(error)
);

// Response Interceptor

api.interceptors.response.use(
    (response) => response,
    (error) => {
        if( error.response && error.response.status === 401 ) {
            console.log("Unauthorized Redirecting to login...")
            toast(error.response.data.error)
            window.location.href = '/login';
        }
        return Promise.reject(error)
    }
)

export default api