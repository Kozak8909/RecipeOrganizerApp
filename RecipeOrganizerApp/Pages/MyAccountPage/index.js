import { StyleSheet, Text, View, Image } from 'react-native';
import Header from '../../src/sharedComponents/header';
import { SafeAreaView } from 'react-native-safe-area-context';
import { useDispatch, useSelector } from 'react-redux';
import { logout } from '../../src/redux/authState/authSlice';
import { setUser } from '../../src/redux/userState/userSlice';
import { clearUserRecipes } from '../../src/redux/userRecipesState/userRecipeSlice';
import { useTheme } from '../../src/hooks/useTheme';

const MyAccountPage = () => {
    const colors = useTheme();
    const styles = createStyles(colors);
    const dispatch = useDispatch();
    const user = useSelector(state => state.user.user);
    const onLogout = () => {
        dispatch(logout());
        dispatch(setUser(null));
        dispatch(clearUserRecipes());
    }

    /* Generic Avatar based on username */
    const avatarUrl = `https://ui-avatars.com/api/?name=${user?.username}&background=random&size=256`;

    return (
        <SafeAreaView style={styles.container}>
            <Header title="My Account" buttonType="logout" handleFunction={onLogout} />

            <View style={styles.profileHeader}>
                <Image source={{ uri: avatarUrl }} style={styles.avatar} />
                <Text style={styles.username}>{user?.username}</Text>
            </View>

            <View style={styles.infoCard}>
                <Text style={styles.label}>Email Address</Text>
                <Text style={styles.value}>{user?.email}</Text>
            </View>

            <View style={styles.infoCard}>
                <Text style={styles.label}>Member ID</Text>
                <Text style={styles.value}>#{user?.id}</Text>
            </View>

        </SafeAreaView>
    );
}

const createStyles = (colors) => StyleSheet.create({
    container: {
        padding: 16,
        backgroundColor: colors.background,
        height: '100%',
    },
    profileHeader: {
        alignItems: 'center',
        marginVertical: 24,
    },
    avatar: {
        width: 100,
        height: 100,
        borderRadius: 50,
        marginBottom: 16,
        borderWidth: 2,
        borderColor: colors.text,
    },
    username: {
        fontSize: 28,
        fontWeight: 'bold',
        color: colors.text,
        fontFamily: 'DancingScript-Bold',
    },
    infoCard: {
        backgroundColor: colors.inputBackground,
        padding: 16,
        borderRadius: 12,
        marginBottom: 12,
        borderWidth: 1,
        borderColor: colors.border,
    },
    label: {
        color: colors.textDim,
        fontSize: 14,
        marginBottom: 4,
        textTransform: 'uppercase',
        letterSpacing: 1,
    },
    value: {
        color: colors.text,
        fontSize: 18,
        fontWeight: '500',
    }
});

export default MyAccountPage;
