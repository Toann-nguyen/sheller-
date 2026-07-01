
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
    viewTitle: {
        flexDirection: 'row',
        alignItems: 'center',
        justifyContent: 'space-between'
    },
    txtTitle: {
        fontWeight: '500',
        fontFamily: Fonts.family.SFProDisplay,
    },
    txtTitleSub: {
        fontFamily: Fonts.family.SFProDisplay,
        fontSize: Fonts.size.Small,
    },
    txtSub: {
        fontFamily: Fonts.family.SFProDisplay,
        fontSize: Fonts.size.Small,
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
        padding: 12,
        borderRadius: 4,
        alignItems: 'center',
        justifyContent: 'center'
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
    txtSubmit: {
        fontSize: Fonts.size.Large,
        fontFamily: Fonts.family.SFProDisplay,
        color: '#fff'
    },
    item: {
        alignItems: 'center',
        flexDirection: 'row',
        borderRadius: 4,
        borderWidth: 1,
        borderColor: Colors.background2[3],
        paddingRight: 12,
    },
    viewItemLeft: {
        backgroundColor: Colors.primary[1],
        width: 60,
        height: 60,
        justifyContent: 'center',
        alignItems: 'center',
        margin: 12,
    },
});

export default styles;
