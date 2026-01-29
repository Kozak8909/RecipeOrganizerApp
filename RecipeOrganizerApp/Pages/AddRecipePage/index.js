import { useState } from 'react';
import { View, ScrollView, Text, TextInput, StyleSheet, Pressable, Alert, Switch } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { useDispatch, useSelector } from 'react-redux';
import Header from '../../src/sharedComponents/header';
import { addUserRecipe } from '../../src/redux/userRecipesState/userRecipeSlice';
import { setCurrentRecipe } from '../../src/redux/currentRecipeState/currentRecipeSlice';
import { useTheme } from '../../src/hooks/useTheme';
import { useNavigation } from '@react-navigation/native';
import { useMutation, useQueryClient } from '@tanstack/react-query';
import { createRecipe, updateRecipe } from '../../src/queryFunctions/recipesRequests';

const AddRecipePage = ({ route }) => {
    const colors = useTheme();
    const styles = createStyles(colors);
    const dispatch = useDispatch();
    const queryClient = useQueryClient();

    const recipeToEdit = route?.params?.recipe;
    const isEditMode = !!recipeToEdit;

    const { mutateAsync: createMutation } = useMutation({
        mutationFn: (payload) => createRecipe(payload),
        onSuccess: () => queryClient.invalidateQueries(['recipes'])
    });

    const { mutateAsync: updateMutation } = useMutation({
        mutationFn: ({ id, payload }) => updateRecipe(id, payload),
        onSuccess: () => queryClient.invalidateQueries(['recipes'])
    });

    const userId = useSelector((state) => state.user.user.id);

    const navigation = useNavigation();

    const [name, setName] = useState(recipeToEdit?.name || "");
    const [desc, setDesc] = useState(recipeToEdit?.desc || "");
    const [ingredients, setIngredients] = useState(recipeToEdit?.ingredients?.join(", ") || "");
    const [cookingMethod, setCookingMethod] = useState(recipeToEdit?.cookingMethod || "");
    const [isPublic, setIsPublic] = useState(recipeToEdit?.isPublic || false);

    const onPress = async () => {
        if (!name.trim() || !desc.trim() || !ingredients.trim() || !cookingMethod.trim()) {
            Alert.alert("Missing Fields", "Please fill in all fields before saving.");
            return;
        }

        const ingredientsArr = ingredients.split(",").map(item => item.trim());
        const payload = { userId, name, desc, ingredients: ingredientsArr, cookingMethod, isPublic };

        try {
            if (isEditMode) {
                await updateMutation({ id: recipeToEdit.id, payload });
                dispatch(setCurrentRecipe({ ...payload, id: recipeToEdit.id })); // Update the current view
                Alert.alert("Success", "Recipe updated successfully!");
            } else {
                await createMutation(payload);
                Alert.alert("Success", "Recipe created successfully!");
            }

            // Clear fields only if we are creating new
            if (!isEditMode) {
                setName("");
                setDesc("");
                setIngredients("");
                setCookingMethod("");
                setIsPublic(false);
            }

            // Navigate back
            navigation.goBack();

        } catch (error) {
            console.error(error);
            const message = error.response?.data?.message || error.message;
            Alert.alert("Failed", message);
        }
    }

    return (
        <SafeAreaView style={styles.container}>
            <Header title={isEditMode ? "Edit Recipe" : "Save Your Recipe!"} />
            <View>
                <Text style={styles.heading}>How's your dish called?</Text>
                <TextInput
                    style={styles.input}
                    cursorColor={'gray'}
                    inputMode={'text'}
                    placeholder='Spaghetti bolognese'
                    placeholderTextColor={colors.placeholder}
                    value={name}
                    onChangeText={setName}
                />
            </View>
            <View>
                <Text style={styles.heading}>Add some description!</Text>
                <TextInput
                    style={styles.input}
                    cursorColor={'gray'}
                    inputMode={'text'}
                    placeholder='A simple italian dish...'
                    placeholderTextColor={colors.placeholder}
                    value={desc}
                    onChangeText={setDesc}
                />
            </View>
            <View>
                <Text style={styles.heading}>What's your dish made of?</Text>
                <TextInput
                    style={styles.input}
                    cursorColor={'gray'}
                    inputMode={'text'}
                    placeholder='spaghetti 100g, tomato paste...'
                    placeholderTextColor={colors.placeholder}
                    value={ingredients}
                    onChangeText={setIngredients}
                />
            </View>
            <ScrollView>
                <Text style={styles.heading}>Tell us how you made it!</Text>
                <TextInput
                    style={styles.input}
                    multiline
                    numberOfLines={150}
                    cursorColor={'gray'}
                    inputMode={'text'}
                    placeholder='Mix the milk with...'
                    placeholderTextColor={colors.placeholder}
                    value={cookingMethod}
                    onChangeText={setCookingMethod}
                />

                <View style={styles.switchContainer}>
                    <Text style={styles.switchLabel}>Make Public?</Text>
                    <Switch
                        trackColor={{ false: colors.toggleTrackFalse, true: colors.toggleTrackTrue }}
                        thumbColor={isPublic ? colors.toggleThumbActive : colors.toggleThumbInactive}
                        ios_backgroundColor={colors.toggleIosBackground}
                        onValueChange={setIsPublic}
                        value={isPublic}
                    />
                </View>

                <Pressable style={styles.button} onPress={onPress}>
                    <Text style={styles.buttonText}>{isEditMode ? "Update Recipe" : "Save Recipe"}</Text>
                </Pressable>
            </ScrollView>
        </SafeAreaView>
    );
}

const createStyles = (colors) => StyleSheet.create({
    container: {
        padding: 16,
        backgroundColor: colors.background,
        height: '100%',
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
    },
    buttonText: {
        fontSize: 18,
        fontWeight: 600,
        color: colors.text,
        textAlign: 'center'
    },
    switchContainer: {
        flexDirection: 'row',
        alignItems: 'center',
        justifyContent: 'space-between',
        marginBottom: 16,
        paddingHorizontal: 8,
    },
    switchLabel: {
        fontSize: 18,
        fontWeight: 600,
        color: colors.text,
    }
});

export default AddRecipePage;