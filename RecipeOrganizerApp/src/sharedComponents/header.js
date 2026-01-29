import { View, Text, StyleSheet, Pressable } from 'react-native';
import { useTheme } from '../hooks/useTheme';

const Header = ({ title, buttonType, handleFunction, onEdit, onDelete }) => {
    const colors = useTheme();
    const styles = createStyles(colors);

    return (
        <View style={styles.container}>
            <Text style={styles.title}>{title ? title : "RecipeOrganizer"}</Text>
            {buttonType === 'refresh' && (
                <Pressable onPress={handleFunction}>
                    <Text style={styles.refreshIcon}>↻</Text>
                </Pressable>
            )}
            {buttonType === 'logout' && (
                <Pressable onPress={handleFunction}>
                    <Text style={styles.logoutIcon}>Logout</Text>
                </Pressable>
            )}
            {buttonType === 'add' && (
                <Pressable onPress={handleFunction}>
                    <Text style={styles.addIcon}>+</Text>
                </Pressable>
            )}
            {buttonType === 'recipe' && (
                <View style={styles.actionsContainer}>
                    {onEdit && (
                        <Pressable onPress={onEdit}>
                            <Text style={styles.editIcon}>✎</Text>
                        </Pressable>
                    )}
                    {onDelete && (
                        <Pressable onPress={onDelete}>
                            <Text style={styles.deleteIcon}>🗑</Text>
                        </Pressable>
                    )}
                </View>
            )}
        </View>
    );
}

const createStyles = (colors) => StyleSheet.create({
    container: {
        display: 'flex',
        flexDirection: 'row',
        justifyContent: 'space-between',
        alignItems: 'center',
        borderBottomColor: colors.border,
        borderBottomWidth: 1,
        paddingBottom: 8,
        marginBottom: 16,
    },
    title: {
        fontFamily: 'DancingScript-Bold',
        fontSize: 40,
        color: colors.textLight,
    },
    refreshIcon: {
        color: colors.textLight,
        fontSize: 28,
        fontWeight: 'bold',
    },
    addIcon: {
        color: colors.textLight,
        fontSize: 32,
        fontWeight: 'bold',
    },
    logoutIcon: {
        color: colors.textLight,
        fontSize: 16,
        fontWeight: 'bold',
    },
    actionsContainer: {
        display: 'flex',
        flexDirection: 'row',
        gap: 16,
    },
    editIcon: {
        color: colors.textLight,
        fontSize: 24,
        fontWeight: 'bold',
    },
    deleteIcon: {
        color: colors.textLight,
        fontSize: 24,
        fontWeight: 'bold',
    },
});

export default Header;