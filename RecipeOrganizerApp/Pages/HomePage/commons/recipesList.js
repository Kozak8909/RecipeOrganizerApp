import { FlatList, View, Text, StyleSheet, ActivityIndicator } from "react-native";
import { useQuery } from "@tanstack/react-query";
import { fetchRecipes } from "../../../src/queryFunctions/recipesRequests";
import Item from "./listItem";
import { useTheme } from "../../../src/hooks/useTheme";

const RecipesList = ({ searchQuery }) => {
    const colors = useTheme();
    const styles = createStyles(colors);

    const { data, isFetched } = useQuery({
        queryKey: ['recipes'],
        queryFn: fetchRecipes,
    });

    // Filter logic
    const filteredData = data?.filter(item => {
        const query = searchQuery.toLowerCase();
        return (
            item.name.toLowerCase().includes(query) ||
            item.ingredients.some(ing => ing.toLowerCase().includes(query))
        );
    });

    if (!isFetched) {
        return (
            <View style={styles.centerContainer}>
                <ActivityIndicator size="large" color={colors.button} />
                <Text style={styles.loadingText}>Loading delicious recipes...</Text>
            </View>
        );
    }

    if (!data || data.length === 0) {
        return (
            <View style={styles.emptyContainer}>
                <Text style={styles.emoji}>🍳</Text>
                <Text style={styles.emptyTitle}>No Recipes Found</Text>
                <Text style={styles.emptySubtitle}>There are no recipes to display yet.</Text>
            </View>
        );
    }

    return (
        <FlatList
            data={filteredData}
            renderItem={({ item }) => <Item item={item} />}
            keyExtractor={item => item.id.toString()}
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
        color: colors.textLight,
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