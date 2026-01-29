import { View, TextInput, StyleSheet } from "react-native";
import { useTheme } from "../hooks/useTheme";

const SearchBar = ({ searchQuery, setSearchQuery }) => {
    const colors = useTheme();
    const styles = createStyles(colors);

    return (
        <View style={styles.container}>
            <TextInput
                style={styles.input}
                placeholder="Search recipes..."
                placeholderTextColor={colors.placeholder}
                value={searchQuery}
                onChangeText={setSearchQuery}
                cursorColor={colors.text}
            />
        </View>
    );
}

const createStyles = (colors) => StyleSheet.create({
    container: {
        marginBottom: 16,
    },
    input: {
        backgroundColor: colors.inputBackground,
        padding: 12,
        borderRadius: 12,
        color: colors.text,
        borderWidth: 1,
        borderColor: colors.border,
        fontSize: 16,
    }
});

export default SearchBar;
