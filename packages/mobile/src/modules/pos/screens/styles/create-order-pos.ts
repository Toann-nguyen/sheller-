
import { Fonts } from 'app-assets';
import { getStatusBarHeight } from 'app-common';
import { StyleSheet } from 'react-native';

const styles = StyleSheet.create({
    container: {
        flex: 1,
        backgroundColor: "#fff",
        width: '100%',
        height: '100%',
        paddingTop: getStatusBarHeight() + 16,
    },
    header: {
        flexDirection: 'row',
        alignItems: 'center',
        paddingHorizontal: 12,
    },
    inputDiscount: {
        fontFamily: Fonts.family.SFProDisplay,
        fontWeight: '500',
        // width: 100,
        textAlign: 'right'
    }
});

export default styles;
