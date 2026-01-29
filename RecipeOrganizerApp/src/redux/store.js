import { configureStore, combineReducers } from '@reduxjs/toolkit';
import currentRecipeReducer from './currentRecipeState/currentRecipeSlice';
import userReducer from './userState/userSlice';
import authReducer from './authState/authSlice';
import userRecipeReducer from './userRecipesState/userRecipeSlice';
import { persistStore, persistReducer, FLUSH, REHYDRATE, PAUSE, PERSIST, PURGE, REGISTER } from 'redux-persist';
import AsyncStorage from '@react-native-async-storage/async-storage';

const rootReducer = combineReducers({
    userRecipes: userRecipeReducer,
    currentRecipe: currentRecipeReducer,
    user: userReducer,
    auth: authReducer,
});

const persistConfig = {
    key: 'root',
    storage: AsyncStorage,
    whitelist: ['userRecipes', 'user', 'auth'],
};


const persistedReducer = persistReducer(persistConfig, rootReducer);

export const store = configureStore({
    reducer: persistedReducer,
    middleware: (getDefaultMiddleware) =>
        getDefaultMiddleware({
            serializableCheck: {
                ignoredActions: [FLUSH, REHYDRATE, PAUSE, PERSIST, PURGE, REGISTER],
            },
        }),
});

export const persistor = persistStore(store);
