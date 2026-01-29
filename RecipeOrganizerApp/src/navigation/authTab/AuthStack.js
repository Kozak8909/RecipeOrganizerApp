import { createStackNavigator } from '@react-navigation/stack';
import Login from '../../../Pages/LoginPage/index';
import Register from '../../../Pages/RegisterPage/index';

const Stack = createStackNavigator()

const authStack = () => {
    return (
        <Stack.Navigator initialRouteName="LoginScreen">
            <Stack.Screen
                name="LoginScreen"
                component={Login}
                options={{ headerShown: false }}
            />
            <Stack.Screen
                name="RegisterScreen"
                component={Register}
                options={{ headerShown: false }}
            />
        </Stack.Navigator>
    );
}

export default authStack;