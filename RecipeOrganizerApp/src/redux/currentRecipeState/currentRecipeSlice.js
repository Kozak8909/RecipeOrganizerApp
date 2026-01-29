import { createSlice } from '@reduxjs/toolkit';

const initialState = {
    recipe: [],
};

export const recipeSlice = createSlice({
    name: 'currentRecipe',
    initialState,
    reducers: {
        setCurrentRecipe: (state, action) => {
            state.recipe = action.payload;
        }
    }
});

export const { setCurrentRecipe } = recipeSlice.actions;
export default recipeSlice.reducer;