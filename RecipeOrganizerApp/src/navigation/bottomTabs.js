import { createBottomTabNavigator } from '@react-navigation/bottom-tabs';
import HomeTab from './homeTab/HomeStack';
import MyRecipesTab from './myRecepiesTab/MyRecepiesStack';
import MyAccountTab from '../../Pages/MyAccountPage/index';
import LoginTab from './authTab/AuthStack';
import { useSelector } from 'react-redux';
import { Text } from 'react-native';
import { colors } from '../styles/colors';

const Tab = createBottomTabNavigator();

const bottomTab = () => {
    const isAuthenticated = useSelector(state => state.auth.isAuthenticated)

    return (
        <Tab.Navigator
            screenOptions={({ route }) => ({
                headerShown: false,
                tabBarIcon: ({ focused, color, size }) => {
                    let iconName;

                    if (route.name === 'Home') {
                        iconName = '🏠';
                    } else if (route.name === 'My Recipes') {
                        iconName = '🍳';
                    } else if (route.name === 'My Account') {
                        iconName = '👤';
                    } else if (route.name === 'Login') {
                        iconName = '🔐';
                    }

                    return <Text style={{ fontSize: size, color: color }}>{iconName}</Text>;
                },
                tabBarActiveTintColor: colors.button,
                tabBarInactiveTintColor: colors.textDim,
                tabBarStyle: {
                    backgroundColor: colors.background,
                    borderTopColor: colors.border,
                }
            })}
        >
            <Tab.Screen
                name="Home"
                component={HomeTab}
            />
            {isAuthenticated ?
                <>
                    <Tab.Screen
                        name="My Recipes"
                        component={MyRecipesTab}
                    />
                    <Tab.Screen
                        name="My Account"
                        component={MyAccountTab}
                    />
                </> :
                <Tab.Screen
                    name="Login"
                    component={LoginTab}
                />
            }

        </Tab.Navigator>
    );
}

export default bottomTab;