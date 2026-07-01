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
        justifyContent: 'space-between'
    },
    viewMenu: {
        flexDirection: 'row',
        alignItems: 'center',
    },
    btnMenu: {
        paddingVertical: 8,
        // height: 48,
        borderWidth: 1,
        borderColor: Colors.neutral[3],
        borderRadius: 4,
        alignItems: 'center',
        flexDirection: 'row',
        paddingHorizontal: 12,
        justifyContent: 'space-between'
    },
    txtMenu: {
        fontSize: 16,
        fontWeight: '500',
        fontFamily: Fonts.family.SFProDisplay,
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
        color: Colors.neutral[2]
    },
    txtPrice: {
        fontFamily: Fonts.family.SFProDisplay,
        fontWeight: '500',
        color: Colors.semantic[1]
    },
    txtPrice1: {
        fontFamily: Fonts.family.SFProDisplay,
        fontWeight: '500',
        color: Colors.semantic[1],
        fontSize: 12,
    },
    txtPriceNumber: {
        fontFamily: Fonts.family.SFProDisplay,
        fontWeight: '500',
        color: Colors.semantic[1]
    },
    txtTitle: {
        fontWeight: '500',
        fontFamily: Fonts.family.SFProDisplay,
    },
    txtSubTitle: {
        fontFamily: Fonts.family.SFProDisplay,
    },
    btnSelect: {
        flexDirection: 'row',
        alignItems: 'center',
    },
    txtSub: {
        fontFamily: Fonts.family.SFProDisplay,
        color: Colors.neutral[2]
    },
    txtBankNameId: {
        fontFamily: Fonts.family.SFProDisplay,
        fontSize: 14,
    },
    txtBankName: {
        fontFamily: Fonts.family.SFProDisplay,
        fontSize: 14,
        color: Colors.neutral[2]
    },
    txtSuccess: {
        fontFamily: Fonts.family.SFProDisplay,
        color: Colors.primary[1],
        fontSize: 12,
        fontWeight: '500'
    },
    viewBottom: {
        position: 'absolute',
        bottom: 0,
        left: 0,
        right: 0,
        padding: 12,
        paddingBottom: 20,
        backgroundColor: '#fff',
    },
    btnSubmit: {
        backgroundColor: Colors.primary[1],
        height: 48,
        justifyContent: 'center',
        alignItems: 'center',
        borderRadius: 4,
    },
    txtStatusDone: {
        fontFamily: Fonts.family.SFProDisplay,
        fontWeight: '500',
        color: Colors.primary[1]
    },
    img: {
        width: 40,
        height: 40,
        tintColor: Colors.neutral[1]
    }
});

export default styles;
