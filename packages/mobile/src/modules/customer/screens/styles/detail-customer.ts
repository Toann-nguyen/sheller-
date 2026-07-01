import { Colors } from 'app-assets';
import { StyleSheet } from 'react-native';
const styles = StyleSheet.create({
    container: {
        flex: 1,
        backgroundColor: Colors.background.white,
        width: '100%',
        height: '100%',
    },
    header: {
        height: 80,
        paddingHorizontal: 16,
        flexDirection: 'row',
        alignItems: 'flex-start',
        justifyContent: 'space-between',
        paddingVertical: 8,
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
