import { API_URL } from "@env";
import axios from "axios";

export const fetchRecipes = async () => {
    const response = await axios.get(`${API_URL}/recipes/all`);
    return response.data;
}

export const createRecipe = async (recipeData) => {
    await axios.post(`${API_URL}/recipes/`, recipeData);
}

export const fetchUserRecipes = async (userId) => {
    const response = await axios.get(`${API_URL}/recipes/user/${userId}`);
    return response.data;
}

export const fetchPublicRecipes = async (userId) => {
    const response = await axios.get(`${API_URL}/recipes/public/${userId}`);
    return response.data;
}

export const updateRecipe = async (recipeId, recipeData) => {
    await axios.patch(`${API_URL}/recipes/${recipeId}`, recipeData);
}

export const deleteRecipe = async (recipeId) => {
    await axios.delete(`${API_URL}/recipes/${recipeId}`);
}
