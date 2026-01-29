import { FlatList, View, Text, StyleSheet } from "react-native";
import Item from "./listItem";
import { useSelector } from "react-redux";
import { useTheme } from "../../../src/hooks/useTheme";
import { useQuery } from "@tanstack/react-query";
import { fetchUserRecipes } from "../../../src/queryFunctions/recipesRequests";
import { useEffect } from "react";
import { useDispatch } from "react-redux";
import { setUserRecipes } from "../../../src/redux/userRecipesState/userRecipeSlice";

const RecipesList = ({ searchQuery }) => {
    const colors = useTheme();
    const styles = createStyles(colors);
    const localData = useSelector(state => state.userRecipes.recipes);
    const userId = useSelector(state => state.user.user.id);
    const { data, isLoading, error } = useQuery({
        queryKey: ['userRecipes', userId],
        queryFn: () => fetchUserRecipes(userId),
    })

    const dispatch = useDispatch();
    useEffect(() => {
        if (data) {
            dispatch(setUserRecipes(data));
        }
    }, [data])

    // Filter data logic
    const filteredData = localData?.filter(item => {
        const query = searchQuery.toLowerCase();
        return (
            item.name.toLowerCase().includes(query) ||
            item.ingredients.some(ing => ing.toLowerCase().includes(query))
        );
    });

    if (isLoading) {
        return (
            <View style={styles.emptyContainer}>
                <Text style={styles.emoji}>📝</Text>
                <Text style={styles.emptyTitle}>Loading...</Text>
            </View>
        );
    }

    if (error) {
        return (
            <View style={styles.emptyContainer}>
                <Text style={styles.emoji}>📝</Text>
                <Text style={styles.emptyTitle}>Error</Text>
            </View>
        );
    }

    if (!localData || localData.length === 0) {
        return (
            <View style={styles.emptyContainer}>
                <Text style={styles.emoji}>📝</Text>
                <Text style={styles.emptyTitle}>No Recipes Yet</Text>
                <Text style={styles.emptySubtitle}>Start by adding your favorite recipe!</Text>
            </View>
        );
    }

    return (
        <FlatList
            data={filteredData}
            renderItem={({ item }) => <Item item={item} />}
            keyExtractor={item => item.id}
            contentContainerStyle={styles.listContent}
        />
    );
}

const createStyles = (colors) => StyleSheet.create({
    emptyContainer: {
        flex: 1,
        justifyContent: 'center',
        alignItems: 'center',
        padding: 40,
        marginTop: 50,
    },
    emoji: {
        fontSize: 64,
        marginBottom: 16,
    },
    emptyTitle: {
        fontSize: 20,
        fontWeight: 'bold',
        color: colors.textLight, // Using light color as the background seems dark in this page
        marginBottom: 8,
    },
    emptySubtitle: {
        fontSize: 16,
        color: colors.textDim,
        textAlign: 'center',
        lineHeight: 22,
    },
    listContent: {
        paddingBottom: 20,
    },
});

export default RecipesList;