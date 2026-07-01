import { Colors, Fonts } from 'app-assets';
import { Dimensions, StyleSheet } from 'react-native';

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
    },
    txtTitle: {
        fontWeight: '500',
        fontFamily: Fonts.family.SFProDisplay,
        fontSize: 16,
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
        color: Colors.neutral[1]
    },
    txtSubPrice1: {
        fontFamily: Fonts.family.SFProDisplay,
    },
    txtPrice: {
        fontFamily: Fonts.family.SFProDisplay,
        fontWeight: '500',
        color: Colors.neutral[1],
        fontSize: 16,
    },
    txtPriceNumber: {
        fontFamily: Fonts.family.SFProDisplay,
        fontWeight: '500',
        color: Colors.semantic[1],
        fontSize: Fonts.size.Large
    },
    btnShipping: {
        flexDirection: 'row',
        alignItems: 'center',
        height: 40,
        borderWidth: 1,
        borderColor: Colors.neutral[3],
        borderRadius: 4,
        justifyContent: 'space-between',
        paddingHorizontal: 12,
    },
    btnShippingActive: {
        flexDirection: 'row',
        alignItems: 'center',
        height: 40,
        backgroundColor: Colors.primary[2],
        borderWidth: 1,
        borderColor: Colors.neutral[3],
        borderRadius: 4,
        justifyContent: 'space-between',
        paddingHorizontal: 12,
    },
    txtItem: {
        fontFamily: Fonts.family.SFProDisplay,
        // color: Colors.neutral[2]
    },
    txtShippingPartner: {
        fontFamily: Fonts.family.SFProDisplay,
        fontSize: 12,
        fontWeight: '500',
        marginLeft: 12,
    },
    txtAddress: {
        fontFamily: Fonts.family.SFProDisplay,
        color: Colors.neutral[1],
        // fontWeight:'500'
    },
    inputDiscount: {
        fontFamily: Fonts.family.SFProDisplay,
        fontWeight: '500',
        // width: 100,
        textAlign: 'right',
        borderBottomWidth: 1,
        borderBottomColor: Colors.border.Gray
    }
});

export default styles;
