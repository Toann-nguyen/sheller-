import { Colors, Fonts } from 'app-assets';
import { getStatusBarHeight } from 'app-common';
import { StyleSheet } from 'react-native';

const styles = StyleSheet.create({
    container: {
        flex: 1,
        backgroundColor: Colors.background.white,
        width: '100%',
        height: '100%',
    },
    viewTitle: {
        borderBottomWidth: 1,
        paddingHorizontal: 12,
        paddingVertical: 8,
        borderBottomColor: Colors.border.Gray,
        flexDirection: 'row',
        justifyContent: 'space-between',
        alignItems: 'center',
    },
    txtTitle: {
        color: Colors.neutral[1],
        fontSize: 16,
        fontFamily: Fonts.family.SFProDisplay,
        fontWeight: '600'
    },
    header: {
        paddingHorizontal: 12,
        width: '100%',
        height: 76,
        flexDirection: 'row',
        alignItems: 'center',
        justifyContent: 'space-between',
        // borderBottomWidth: 1,
        // borderColor: Colors.border.Gray,
        paddingTop: getStatusBarHeight(),
        backgroundColor: "#fff",
    },
    btnType: {
        height: 48,
    }
});

export default styles;
