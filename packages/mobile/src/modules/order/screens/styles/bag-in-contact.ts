import { StyleSheet, Dimensions } from 'react-native';
import { Colors, Fonts } from 'app-assets';
import { getStatusBarHeight, isIpadOrTablet, isIphoneX } from 'app-common';

const { width } = Dimensions.get('window');

const styles = StyleSheet.create({
    container: {
        flex: 1,
        backgroundColor: Colors.background.white,
        width: '100%',
        height: '100%',
    },
    viewPromo: {
        flexDirection: 'row',
        alignItems: 'center',
        height: 40,
        justifyContent: 'space-between',
        borderBottomColor: Colors.border.Gray,
        borderBottomWidth: 1,
    },
    txtPromo: {
        fontFamily: Fonts.family.SFProDisplay,
        fontSize: Fonts.size.Small,
        fontWeight: '500',
    },
    txtPromo2: {
        fontFamily: Fonts.family.SFProDisplay,
        fontSize: Fonts.size.Small,
        fontWeight: '500',
        color: Colors.neutral[2]
    },
    iconPromo: {
        color: Colors.neutral[2],
        marginLeft: 8,
    },
    btnSelectAll: {
        flexDirection: 'row',
        alignItems: 'center',

    },
    txtTotalAmount: {
        fontFamily: Fonts.family.SFProDisplay,
        fontSize: Fonts.size.VerySmall,
        fontWeight: '500',
    },
    txtPrice: {
        fontFamily: Fonts.family.SFProDisplay,
        fontSize: Fonts.size.Large,
        fontWeight: '500',
        color: Colors.semantic[1]
    },
    txtBtnBuy: {
        fontFamily: Fonts.family.SFProDisplay,
        color: '#fff'
    }
});

export default styles;
