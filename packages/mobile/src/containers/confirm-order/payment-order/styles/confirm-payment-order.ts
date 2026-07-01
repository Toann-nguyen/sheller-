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
    header2: {
        height: 36,
        flexDirection: 'row',
        alignItems: 'center',
        width: '100%',
        paddingHorizontal: 12,
        backgroundColor: '#fff',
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
        color: Colors.neutral[1]
    },
    txtPrice: {
        fontFamily: Fonts.family.SFProDisplay,
        fontWeight: '500',
        color: Colors.neutral[1],
    },
    txtPriceNumber: {
        fontFamily: Fonts.family.SFProDisplay,
        fontWeight: '500',
        color: Colors.semantic[1],
        fontSize: Fonts.size.Large
    },
    txtTitle: {
        fontWeight: '500',
        fontFamily: Fonts.family.SFProDisplay,
        fontSize: 16,
    },
    txtSub: {
        fontFamily: Fonts.family.SFProDisplay,
        // color: Colors.neutral[2],
    },
    btnSelect: {
        flexDirection: 'row',
        alignItems: 'center',
    },
    selectDate: {
        borderWidth: 0,
        borderBottomWidth: 1,
        paddingTop: 0,
        paddingBottom: 0,
    },
    btnDeposit: {
        flexDirection: 'row',
        alignItems: 'center',
    },
    btnAddRemove: {
        borderRadius: 4,
        width: 20,
        height: 20,
        justifyContent: 'center',
        alignItems: 'center',
        borderWidth: 1,
        color: Colors.neutral[2],
    },
    txtAddress: {
        fontFamily: Fonts.family.SFProDisplay,
        color: Colors.neutral[1],
        // color: Colors.neutral[2]
    }
});

export default styles;
