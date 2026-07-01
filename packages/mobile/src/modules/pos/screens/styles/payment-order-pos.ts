
import { Colors, Fonts } from 'app-assets';
import { StyleSheet } from 'react-native';

const styles = StyleSheet.create({
    container: {
        flex: 1,
        backgroundColor: "#fff",
        width: '100%',
        height: '100%',
    },
    header: {
        flexDirection: 'row',
        alignItems: 'center',
        paddingHorizontal: 12,
    },
    inputDiscount: {
        fontFamily: Fonts.family.SFProDisplay,
        fontWeight: '500',
        // width: 100,
        textAlign: 'right'
    },
    btnSelect: {
        flexDirection: 'row',
        alignItems: 'center',
    },
    btnMenu: {
        paddingVertical: 8,
        // height: 48,
        borderWidth: 1,
        borderColor: Colors.neutral[3],
        borderRadius: 4,
        alignItems: 'center',
        flexDirection: 'row',
        paddingHorizontal: 12,
        justifyContent: 'space-between'
    },
    img: {
        width: 40,
        height: 40,
        tintColor: Colors.neutral[1]
    }
});

export default styles;
