import { Colors, Fonts } from 'app-assets';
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
    txtLabel: {
        color: Colors.neutral[2],
        fontFamily: Fonts.family.SFProDisplay
    },
    input: {
        color: Colors.neutral[1],
        fontFamily: Fonts.family.SFProDisplay,
        fontSize: 14
    }
});

export default styles;


