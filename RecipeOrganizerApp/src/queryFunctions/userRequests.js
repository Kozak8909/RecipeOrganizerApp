import { API_URL } from "@env";
import axios from "axios";

export const loginUser = async (userCreds) => {
    const response = await axios.post(`${API_URL}/users/login`, userCreds);
    return response.data;
}

export const registerUser = async (userCreds) => {
    const response = await axios.post(`${API_URL}/users/register`, userCreds);
    return response.data;
}