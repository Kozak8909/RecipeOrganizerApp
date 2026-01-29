import { View, ScrollView, Text, StyleSheet } from 'react-native';
import { useTheme } from '../../../src/hooks/useTheme';

const InfoBlock = ({ ingredients, cookingMethod }) => {
    const colors = useTheme();
    const styles = createStyles(colors);

    return (
        <ScrollView>
            <View>
                <Text style={styles.heading}>Ingredients:</Text>
                {ingredients.map((item, index) => <Text key={index} style={styles.text}>- {item}</Text>)}
            </View>
            <View>
                <Text style={styles.heading}>Cooking Method:</Text>
                <Text style={styles.text}>{cookingMethod}</Text>
            </View>
        </ScrollView>
    );
}

const createStyles = (colors) => StyleSheet.create({
    heading: {
        fontSize: 24,
        fontStyle: 'italic',
        fontWeight: 600,
        color: colors.text,
        marginBottom: 8,
    },
    text: {
        fontSize: 18,
        color: colors.text,
        marginBottom: 4,
    }
});

export default InfoBlock;