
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
    itemAddress: {
        backgroundColor: '#fff',
        flexDirection: 'row',
        padding: 12,
    },
    txtItemName: {
        fontFamily: Fonts.family.SFProDisplay,
        // fontWeight: '500'
    },
    txtLocation: {
        fontFamily: Fonts.family.SFProDisplay,
        color: Colors.semantic[6],
        borderWidth: 1,
        borderColor: Colors.semantic[6],
        borderRadius: 4,
        marginRight: 20,
    },
    txtSub: {
        fontFamily: Fonts.family.SFProDisplay,
        fontSize: 12,
        color: Colors.neutral[2],
        marginLeft: 4
    },
    txtAddressDefault: {
        fontFamily: Fonts.family.SFProDisplay,
        fontSize: 12,
        color: Colors.semantic[5],
        marginLeft: 8,
    },
    viewTitle: {
        height: 44,
        justifyContent: 'center',
        backgroundColor: Colors.background2[1]
    },
    btnMenu: {
        flexDirection: 'row',
        alignItems: 'center',
        justifyContent: 'space-between'
    },
    txtTitle: {
        fontFamily: Fonts.family.SFProDisplay,
    },
    txtLabel: {
        fontFamily: Fonts.family.SFProDisplay,
        color: Colors.neutral[2]
    },
    txtTitleBold: {
        fontFamily: Fonts.family.SFProDisplay,
        fontWeight: '500',
    },
    btnSetting: {
        flexDirection: 'row',
        borderRadius: 4,
        borderWidth: 1,
        alignItems: 'center',
        paddingVertical: 4,
        paddingHorizontal: 8,
        marginLeft: 12,
        borderColor: Colors.neutral[3]
    },
    btnSettingActive: {
        flexDirection: 'row',
        borderRadius: 4,
        borderWidth: 1,
        alignItems: 'center',
        paddingVertical: 4,
        paddingHorizontal: 8,
        marginLeft: 12,
        borderColor: Colors.primary[1]
    },
    btnMenu2: {
        flexDirection: 'row',
        alignItems: 'center',
        padding: 12,
    },
    btnSubmit: {
        backgroundColor: Colors.primary[1],
        position: 'absolute',
        bottom: 20,
        left: 12,
        right: 12,
        height: 40,
        borderRadius: 4,
        justifyContent: 'center',
        alignItems: 'center',
    },
    txtSubmit: {
        fontFamily: Fonts.family.SFProDisplay,
        fontWeight: '500',
        color: "#FFF",
        fontSize: 16
    }
});

export default styles;
