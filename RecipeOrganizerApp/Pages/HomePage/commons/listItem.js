import { Text, Pressable, StyleSheet } from 'react-native';
import { useNavigation } from '@react-navigation/native';
import { useDispatch } from 'react-redux';
import { setCurrentRecipe } from '../../../src/redux/currentRecipeState/currentRecipeSlice';
import { useTheme } from '../../../src/hooks/useTheme';

const Item = ({ item }) => {
    const navigation = useNavigation();
    const dispatch = useDispatch();
    const colors = useTheme();
    const styles = createStyles(colors);

    const handlePress = () => {
        dispatch(setCurrentRecipe(item));
        navigation.navigate('RecipePage');
    };

    return (
        <Pressable style={styles.container} onPress={handlePress}>
            <Text style={styles.name}>{item.name}</Text>
            <Text style={styles.description}>{item.desc}</Text>
        </Pressable>
    );
}

const createStyles = (colors) => StyleSheet.create({
    container: {
        borderColor: colors.border,
        padding: 8,
        borderWidth: 1,
        borderRadius: 12,
        marginBottom: 8,
    },
    name: {
        fontSize: 20,
        fontWeight: 'bold',
        color: colors.text,
    },
    description: {
        fontSize: 16,
        fontStyle: 'italic',
        color: colors.textDim, // Using textDim for description
    }
});

export default Item;