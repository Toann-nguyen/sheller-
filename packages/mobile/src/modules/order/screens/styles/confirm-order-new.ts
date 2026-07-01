import { StyleSheet, Dimensions } from 'react-native';
import { Colors, Fonts } from 'app-assets';
import { DV_WIDTH, getStatusBarHeight, isIpadOrTablet, isIphoneX } from 'app-common';

const { width } = Dimensions.get('window');

const styles = StyleSheet.create({
    container: {
        flex: 1,
        backgroundColor: "#fff",
        width: '100%',
        height: '100%',
    },
    viewContentMenu: {
        height: 36,
        flexDirection: 'row',
        alignItems: 'center',
        justifyContent: 'space-between',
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
        color: Colors.neutral[2]
    },
    viewBottom: {
        position: 'absolute',
        bottom: 0,
        padding: 12,
        paddingBottom: 16,
        backgroundColor: '#fff',
        left: 0,
        right: 0,
    },
    btnSubmit: {
        width: "100%",
        backgroundColor: Colors.primary[1],
        paddingHorizontal: 12,
        height: 48,
        borderRadius: 4,
        alignItems: 'center',
        justifyContent: 'center',
        marginBottom: 12,
    },
    btnPayment: {
        width: "100%",
        backgroundColor: "#fff",
        borderWidth: 1,
        borderColor: Colors.primary[1],
        paddingHorizontal: 12,
        height: 48,
        borderRadius: 4,
        alignItems: 'center',
        justifyContent: 'center',

    },
    viewInput: {
        flexDirection: 'row',
        padding: 12,
    },
    inputPromo: {
        fontSize: Fonts.size.Small,
        fontFamily: Fonts.family.SFProDisplay,
    },
    btnApply: {
        height: 32,
        width: (DV_WIDTH - 36) / 6,
        alignItems: 'center',
        justifyContent: 'center',
        marginLeft: 12,
        borderRadius: 4,
    },
    txtApply: {
        fontSize: Fonts.size.Small,
        fontFamily: Fonts.family.SFProDisplay,
        color: '#fff'
    },
    txtPayment: {
        color: Colors.primary[1], fontSize: 16, fontFamily: Fonts.family.SFProDisplay,
        fontWeight: '500'
    },
    txtOrder: {
        color: '#fff', fontSize: 16, fontFamily: Fonts.family.SFProDisplay,
        fontWeight: '500'
    }
});

export default styles;
