import { createSlice } from "@reduxjs/toolkit";

const initialState = {
    recipes: [],
};

const userRecipeSlice = createSlice({
    name: "userRecipes",
    initialState,
    reducers: {
        setUserRecipes: (state, action) => {
            state.recipes = action.payload;
        },
        addUserRecipe: (state, action) => {
            state.recipes.push(action.payload);
        },
        updateUserRecipe: (state, action) => {
            state.recipes = state.recipes.map(recipe => recipe.id === action.payload.id ? action.payload : recipe);
        },
        removeUserRecipe: (state, action) => {
            state.recipes = state.recipes.filter(recipe => recipe.id !== action.payload);
        },
        clearUserRecipes: (state) => {
            state.recipes = [];
        }
    }
});

export const { setUserRecipes, addUserRecipe, removeUserRecipe, clearUserRecipes } = userRecipeSlice.actions;
export default userRecipeSlice.reducer;
