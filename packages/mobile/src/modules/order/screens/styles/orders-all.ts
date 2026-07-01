import { Colors } from 'app-assets';
import { getStatusBarHeight } from 'app-common';
import { StyleSheet } from 'react-native';
import DeviceInfo from 'react-native-device-info';
const styles = StyleSheet.create({
    container: {
        flex: 1,
        backgroundColor: Colors.background.white,
        width: '100%',
        height: '100%',
        paddingTop: DeviceInfo.hasDynamicIsland() ? 10 : 0,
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
    viewTitle: {
        borderBottomWidth: 1,
        paddingHorizontal: 16,
        paddingVertical: 8,
        borderBottomColor: Colors.border.Gray,
        flexDirection: 'row',
        justifyContent: 'space-between',
        alignItems: 'center',
    },
    txtTitle: {
        color: Colors.text.black,
        fontWeight: '600',
        fontSize: 16,
    },

    viewSubHeader: {
        flexDirection: 'row',
        alignItems: 'center',
        marginTop: 8,
    },
    btnCall: {
        width: 40, height: 40, borderRadius: 20,
        justifyContent: 'center',
        alignItems: 'center',
        backgroundColor: Colors.background.Base
    },
    viewAction: {
        flexDirection: 'row',
        justifyContent: 'space-between',
        alignItems: 'center',
        padding: 16,

    },
    btnAction: {
        height: 30,
        width: 35,
        backgroundColor: Colors.background.LightGray2,
        justifyContent: 'center',
        alignItems: 'center',
    },
    iconAction: {
        fontSize: 16,
        color: Colors.text.black
    },
    tabHeader: {
        height: 35,
        backgroundColor: Colors.background.LightGray2,
        justifyContent: 'space-between',
        alignItems: 'center',
        paddingHorizontal: 16,
        flexDirection: 'row',

    },


});

export default styles;
