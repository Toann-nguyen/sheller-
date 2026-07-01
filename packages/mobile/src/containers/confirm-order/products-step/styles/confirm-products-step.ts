import { StyleSheet, Dimensions } from 'react-native';
import { Colors, Fonts } from 'app-assets';
import { getStatusBarHeight, isIpadOrTablet, isIphoneX } from 'app-common';

const { width } = Dimensions.get('window');

const styles = StyleSheet.create({
    container: {
        flex: 1,
        backgroundColor: "#fff",
        width: '100%',
        height: '100%',
    },
    header: {
        height: 36,
        flexDirection: 'row',
        alignItems: 'center',
        width: '100%',
        paddingHorizontal: 12,
        backgroundColor: '#fff',
    },
    viewMenu: {
        flexDirection: 'row',
        alignItems: 'center',
    },
    btnMenu: {
    },
    txtMenu: {
        fontWeight: '500',
        fontFamily: Fonts.family.SFProDisplay,
        marginHorizontal: 8,
        fontSize: 16,
    },
    viewPromo: {
        flexDirection: 'row',
        alignItems: 'center',
        height: 40,
        justifyContent: 'space-between',
        // borderBottomColor: Colors.border.Gray,
        // borderBottomWidth: 1,
        paddingHorizontal: 12,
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
    txtSubPrice: {
        fontFamily: Fonts.family.SFProDisplay,
        // fontSize: Fonts.size.Small,
        color: Colors.neutral[2]
    },
    txtSubPrice1: {
        fontFamily: Fonts.family.SFProDisplay,
        // fontSize: Fonts.size.Small,
        // color: Colors.neutral[2]
    },
    txtPrice: {
        fontFamily: Fonts.family.SFProDisplay,
        fontWeight: '500',
        color: Colors.neutral[1],
        fontSize: Fonts.size.Large
    },
    txtPriceNumber: {
        fontFamily: Fonts.family.SFProDisplay,
        fontWeight: '500',
        color: Colors.semantic[1],
        fontSize: Fonts.size.Large
    },
    txtSubTitle: {
        fontFamily: Fonts.family.SFProDisplay,
        fontWeight: '500',
    },
    inputDiscount: {
        fontFamily: Fonts.family.SFProDisplay,
        fontWeight: '500',
        // width: 100,
        textAlign: 'right'
    }
});

export default styles;
