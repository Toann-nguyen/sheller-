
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
        borderBottomWidth: 1,
        borderBottomColor: Colors.neutral[3]
    },
    txtItemName: {
        fontFamily: Fonts.family.SFProDisplay,
        fontWeight: '500'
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
        color: Colors.neutral[2]
    },
    txtAddressDefault: {
        fontFamily: Fonts.family.SFProDisplay,
        fontSize: 12,
        color: Colors.semantic[5],
        marginLeft: 8,
    },
    btnCreate: {
        flexDirection: 'row',
        alignItems: 'center',
        paddingHorizontal: 12,
        height: 40,
        alignSelf: 'center',
    },
    txtCreate: {
        fontFamily: Fonts.family.SFProDisplay,
        color: Colors.primary[1],
        marginLeft: 8,
        fontWeight: '600',
        fontSize: 14
    }
});

export default styles;
