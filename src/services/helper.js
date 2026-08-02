import axios from "axios";




export const BASE_URL = 'http://localhost:8080';
export const BASE_CLIENT_URL = 'http://localhost:3000';

export const myAxios = axios.create({
    baseURL: BASE_URL,
}); 