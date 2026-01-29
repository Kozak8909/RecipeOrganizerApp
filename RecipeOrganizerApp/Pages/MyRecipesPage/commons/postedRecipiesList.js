import { FlatList, View, Text, StyleSheet, ActivityIndicator } from "react-native";
import Item from "./listItem";
import { useQuery } from "@tanstack/react-query";
import { useTheme } from "../../../src/hooks/useTheme";
import { fetchPublicRecipes } from "../../../src/queryFunctions/recipesRequests";
import { useSelector } from "react-redux";

const PostedRecipesList = ({ searchQuery }) => {
    const colors = useTheme();
    const styles = createStyles(colors);
    const userId = useSelector((state) => state.user.user?.id);

    const { data, isLoading } = useQuery({
        queryKey: ['userPublicRecipes', userId],
        queryFn: () => fetchPublicRecipes(userId),
        enabled: !!userId,
    });

    // Filter logic
    const filteredData = data?.filter(item => {
        const query = searchQuery.toLowerCase();
        return (
            item.name.toLowerCase().includes(query) ||
            item.ingredients.some(ing => ing.toLowerCase().includes(query))
        );
    });

    if (isLoading) {
        return (
            <View style={styles.centerContainer}>
                <ActivityIndicator size="large" color={colors.button} />
                <Text style={styles.loadingText}>Loading your shared recipes...</Text>
            </View>
        );
    }

    if (!data || data.length === 0) {
        return (
            <View style={styles.emptyContainer}>
                <Text style={styles.emoji}>🌍</Text>
                <Text style={styles.emptyTitle}>No Shared Recipes</Text>
                <Text style={styles.emptySubtitle}>You haven't posted any recipes to the web yet.</Text>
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
    centerContainer: {
        flex: 1,
        justifyContent: 'center',
        alignItems: 'center',
        marginTop: 50,
    },
    loadingText: {
        marginTop: 16,
        fontSize: 16,
        color: colors.textDim,
        fontStyle: 'italic',
    },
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

export default PostedRecipesList;