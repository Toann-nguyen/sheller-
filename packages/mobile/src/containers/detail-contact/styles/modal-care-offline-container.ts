import { Colors } from 'core-assets';
import { Dimensions, StyleSheet } from 'react-native';

const { width } = Dimensions.get('window');

const styles = StyleSheet.create({
    btnSuggest: {
        backgroundColor: Colors.background2[1],
        paddingHorizontal: 8,
        // paddingVertical: 4,
        marginRight: 8,
        marginBottom: 8,
        borderRadius: 4,
        // marginLeft: 8,
        height: 28,
        justifyContent: 'center',
        alignItems: 'center',
        flexDirection: 'row',
    },
});

export default styles;


