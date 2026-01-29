import { createStackNavigator } from '@react-navigation/stack';
import Home from '../../../Pages/HomePage/index';
import RecipePage from '../../../Pages/RecipePage/index';
import AddRecipe from '../../../Pages/AddRecipePage/index';
const Stack = createStackNavigator()

const HomeStack = () => {
    return (
        <Stack.Navigator initialRouteName="HomeScreen">
            <Stack.Screen
                name="HomeScreen"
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

export default HomeStack;