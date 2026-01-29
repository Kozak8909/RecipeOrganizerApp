import { useColorScheme } from 'react-native';
import { palettes } from '../styles/colors';

export const useTheme = () => {
    const scheme = useColorScheme();
    const theme = scheme === 'light' ? 'light' : 'dark';
    return palettes[theme];
};
