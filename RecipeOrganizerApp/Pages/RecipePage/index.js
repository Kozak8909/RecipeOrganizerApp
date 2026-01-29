import { StyleSheet, Alert } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { useSelector } from 'react-redux';

import Header from '../../src/sharedComponents/header';
import InfoBlock from './commons/infoBlock';
import { removeUserRecipe } from '../../src/redux/userRecipesState/userRecipeSlice';
import { useDispatch } from 'react-redux';
import { useNavigation } from '@react-navigation/native';
import { deleteRecipe } from '../../src/queryFunctions/recipesRequests';
import { useTheme } from '../../src/hooks/useTheme';

const RecipePage = () => {
    const colors = useTheme();
    const styles = createStyles(colors);
    const { name, ingredients, cookingMethod } = useSelector((state) => state.currentRecipe.recipe);
    const userId = useSelector((state) => state.user.user?.id);
    const recipe = useSelector((state) => state.currentRecipe.recipe);
    const dispatch = useDispatch();
    const navigation = useNavigation();

    const onEdit = () => {
        navigation.navigate('AddRecipe', { recipe });
    }

    const onDelete = () => {
        Alert.alert(
            "Delete Recipe",
            "Are you sure you want to delete this recipe?",
            [
                { text: "Cancel", style: "cancel" },
                {
                    text: "Delete",
                    style: "destructive",
                    onPress: async () => {
                        try {
                            await deleteRecipe(recipe.id);
                            dispatch(removeUserRecipe(recipe.id));
                            navigation.goBack();
                        } catch (error) {
                            console.error(error);
                            Alert.alert("Error", "Failed to delete recipe.");
                        }
                    }
                }
            ]
        );
    }

    return (
        <SafeAreaView style={styles.container}>
            {userId === recipe.userId
                ? <Header title={name} buttonType={'recipe'} onDelete={onDelete} onEdit={onEdit} />
                : <Header title={name} buttonType={'recipe'} />
            }
            <InfoBlock
                ingredients={ingredients}
                cookingMethod={cookingMethod}
            />
        </SafeAreaView>
    );
}

const createStyles = (colors) => StyleSheet.create({
    container: {
        padding: 16,
        backgroundColor: colors.background,
        height: '100%',
    },
});

export default RecipePage;