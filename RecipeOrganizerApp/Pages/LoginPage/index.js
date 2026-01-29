import { useState } from 'react';
import { View, Text, TextInput, StyleSheet, Pressable, Alert } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { Link, useNavigation } from '@react-navigation/native';
import { useDispatch } from 'react-redux';
import { useMutation } from '@tanstack/react-query';

import Header from '../../src/sharedComponents/header';
import { loginUser } from '../../src/queryFunctions/userRequests';
import { login } from '../../src/redux/authState/authSlice';
import { setUser } from '../../src/redux/userState/userSlice';
import { useTheme } from '../../src/hooks/useTheme';

const Login = () => {
    const colors = useTheme();
    const styles = createStyles(colors);
    const navigation = useNavigation();
    const dispatch = useDispatch();

    const [email, setEmail] = useState("");
    const [password, setPassword] = useState("");

    const { mutateAsync } = useMutation({
        mutationFn: loginUser,
    });

    const onPress = async () => {
        try {
            const user = await mutateAsync({ email, password });
            setEmail("");
            setPassword("");
            if (user.Id !== null) {
                dispatch(login());
                dispatch(setUser(user));
                navigation.navigate("Home")
            }
        } catch (error) {
            const message = error.response?.data?.message || error.message;
            Alert.alert("Login Failed", message);
        }
    }

    return (
        <SafeAreaView style={styles.safeAreContainer}>
            <Header />
            <View style={styles.container}>
                <View style={styles.loginContainer}>
                    <Text style={styles.loginTitle}>Log into your account</Text>
                    <Text style={styles.heading}>Email</Text>
                    <TextInput
                        style={styles.input}
                        cursorColor={'gray'}
                        inputMode={'text'}
                        placeholder='spaghetti@bolognese.com'
                        placeholderTextColor={colors.placeholder}
                        value={email}
                        onChangeText={setEmail}
                    />
                    <Text style={styles.heading}>Password</Text>
                    <TextInput
                        style={styles.input}
                        cursorColor={'gray'}
                        secureTextEntry
                        placeholder='Your password'
                        placeholderTextColor={colors.placeholder}
                        value={password}
                        onChangeText={setPassword}
                    />
                    <Pressable style={styles.button} onPress={onPress}>
                        <Text style={styles.buttonText}>Login</Text>
                    </Pressable>
                    <Text style={styles.text}>Do not have an account? Register <Link screen="RegisterScreen">here!</Link></Text>
                </View>
            </View>
        </SafeAreaView>
    );
}

const createStyles = (colors) => StyleSheet.create({
    safeAreContainer: {
        padding: 16,
        backgroundColor: colors.background,
        height: '100%',
    },
    container: {
        height: '90%',
        justifyContent: 'center'
    },
    loginContainer: {
        padding: 16,
        borderColor: colors.border,
        borderWidth: 1,
        borderRadius: 12,
    },
    loginTitle: {
        fontSize: 32,
        fontWeight: 600,
        color: colors.text,
        paddingBottom: 8,
        marginBottom: 8,
        borderBottomColor: colors.border,
        borderBottomWidth: 1,
    },
    heading: {
        fontSize: 24,
        fontWeight: 600,
        fontStyle: 'italic',
        color: colors.text,
        marginBottom: 8
    },
    input: {
        backgroundColor: colors.inputBackground,
        padding: 8,
        borderColor: colors.border,
        borderWidth: 1,
        borderRadius: 12,
        marginBottom: 8,
        color: colors.text,
    },
    button: {
        backgroundColor: colors.button,
        borderRadius: 12,
        padding: 8,
        marginBottom: 8
    },
    buttonText: {
        fontSize: 18,
        fontWeight: 600,
        color: colors.text,
        textAlign: 'center'
    },
    text: {
        fontSize: 16,
        color: colors.text,
    }
});

export default Login;