import { useQueryClient } from '@tanstack/react-query';
import { Alert, StyleSheet } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import RecipesList from './commons/recipesList';
import Header from '../../src/sharedComponents/header';
import SearchBar from '../../src/sharedComponents/searchBar';
import { useTheme } from '../../src/hooks/useTheme';
import { useState } from 'react';

const HomePage = () => {
    const colors = useTheme();
    const style = createStyles(colors);

    const [searchQuery, setSearchQuery] = useState("");
    const queryClient = useQueryClient();
    const onRefresh = () => {
        try {
            queryClient.invalidateQueries({ queryKey: ['recipes'] });
        } catch (error) {
            Alert.alert("Refresh Failed", "Failed to refresh recipes");
        }
    }
    return (
        <SafeAreaView style={style.container}>
            <Header buttonType="refresh" handleFunction={onRefresh} />
            <SearchBar searchQuery={searchQuery} setSearchQuery={setSearchQuery} />
            <RecipesList searchQuery={searchQuery} />
        </SafeAreaView>
    );
}

const createStyles = (colors) => StyleSheet.create({
    container: {
        padding: 16,
        backgroundColor: colors.background,
        height: '100%',
    }
});

export default HomePage;
