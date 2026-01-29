import { StyleSheet } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import RecipesList from './commons/recipesList';
import PostedRecipesList from './commons/postedRecipiesList';
import Header from '../../src/sharedComponents/header';
import SearchBar from '../../src/sharedComponents/searchBar';
import { useNavigation } from '@react-navigation/native';
import { useTheme } from '../../src/hooks/useTheme';
import { Text, View } from 'react-native';
import { useState } from 'react';

const MyRecipesPage = () => {
    const colors = useTheme();
    const styles = createStyles(colors);
    const [searchQuery, setSearchQuery] = useState("");
    const navigation = useNavigation();
    const onAddRecipe = () => {
        navigation.navigate('AddRecipe');
    }
    return (
        <SafeAreaView style={styles.container}>
            <Header title="My Recipes" buttonType="add" handleFunction={onAddRecipe} />
            <SearchBar searchQuery={searchQuery} setSearchQuery={setSearchQuery} />

            <View style={styles.listContainer}>
                <RecipesList searchQuery={searchQuery} />
            </View>

            <View style={styles.divider} />

            <Text style={styles.sectionHeader}>Your Posted Recipes</Text>

            <View style={styles.listContainer}>
                <PostedRecipesList searchQuery={searchQuery} />
            </View>
        </SafeAreaView>
    );
}

const createStyles = (colors) => StyleSheet.create({
    container: {
        padding: 16,
        backgroundColor: colors.background,
        height: '100%',
        display: 'flex',
        flexDirection: 'column',
    },
    listContainer: {
        flex: 1,
        minHeight: 0,
    },
    header: {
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
    refreshText: {
        color: colors.textLight,
    },
    divider: {
        height: 2,
        backgroundColor: colors.textDim,
        marginTop: 32,
        marginBottom: 8,
        opacity: 0.5,
    },
    sectionHeader: {
        fontSize: 24,
        fontWeight: 'bold',
        fontStyle: 'italic',
        color: colors.textLight,
        marginTop: 16,
        marginBottom: 8,
        borderBottomColor: colors.border,
        borderBottomWidth: 1,
        paddingBottom: 4,
    }
});

export default MyRecipesPage;
