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
    contentContainer: {
        width: width,
        flexDirection: 'row',
        flexWrap: 'wrap',
        justifyContent: 'space-between',
        paddingHorizontal: 16,
        paddingTop: 16,
    },
    txtTitle: {
        fontSize: 16,
        fontFamily: Fonts.family.SFProDisplay
    },
    viewBottom: {
        backgroundColor: '#fff',
        position: 'absolute',
        bottom: 0,
        left: 0,
        right: 0,
        padding: 12,
        paddingBottom: 20,
    },
    btnSubmit: {
        backgroundColor: Colors.primary[1],
        height: 48,
        justifyContent: 'center',
        alignItems: 'center',
        borderRadius: 4,
    },
    btnCancel: {
        borderWidth: 1,
        borderColor: Colors.neutral[5],
        height: 48,
        justifyContent: 'center',
        alignItems: 'center',
        borderRadius: 4,
    }
});

export default styles;
