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
        flexDirection: 'row',
    },
    listMenu: {
        backgroundColor: Colors.background2[1],
        width: 92,
    },
    itemMenu: {
        width: 92,
        justifyContent: 'center',
        alignItems: 'center',
        paddingVertical: 12,
        paddingHorizontal: 8,
    },
    txtItemMenu: {
        fontSize: Fonts.size.Small,
        fontFamily: Fonts.family.SFProDisplay,
        color: Colors.neutral[2],
        textAlign:'center',
    },
    subMenu: {
        width: width - 92,
        padding: 12,
    },
    itemSubMenu: {
        paddingBottom: 8,
        marginBottom: 16,
        borderBottomWidth: 1,
        borderBottomColor: Colors.neutral[3]
    },
    txtSubMenu: {
        fontWeight: '600',
        fontFamily: Fonts.family.SFProDisplay
    },
    imgSubMenu: {
        width: 74,
        height: 74,
        resizeMode: 'cover'
    },
    itemSubMenu1: {
        width: 79,
        alignItems: 'center',
        marginBottom: 12,
    },
    txtSubMenu1: {
        fontFamily: Fonts.family.SFProDisplay,
        marginTop: 4,
        textAlign: 'center'
    }
});

export default styles;
