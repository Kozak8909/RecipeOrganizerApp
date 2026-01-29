import { createStackNavigator } from '@react-navigation/stack';
import Home from '../../../Pages/MyRecipesPage/index';
import RecipePage from '../../../Pages/RecipePage/index';
import AddRecipe from '../../../Pages/AddRecipePage/index';
const Stack = createStackNavigator()

const MyRecepiesStack = () => {
    return (
        <Stack.Navigator initialRouteName="MyRecipes">
            <Stack.Screen
                name="MyRecipes"
                component={Home}
                options={{ headerShown: false }}
            />
            <Stack.Screen
                name="RecipePage"
                component={RecipePage}
                options={{ headerShown: false }}
            />
            <Stack.Screen
                name="AddRecipe"
                component={AddRecipe}
                options={{ headerShown: false }}
            />
        </Stack.Navigator>
    );
}

export default MyRecepiesStack;