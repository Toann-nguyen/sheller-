import { Colors, Fonts } from 'app-assets';
import { DV_WIDTH } from 'app-common';
import { Dimensions, StyleSheet } from 'react-native';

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
        fontFamily: Fonts.family.SFProDisplay,
        fontWeight: '600',
    },
    txtSKU: {
        fontFamily: Fonts.family.SFProDisplay,
        color: Colors.neutral[2],
        fontSize: 12,
    },
    txtPrice: {
        fontFamily: Fonts.family.SFProDisplay,
        color: Colors.semantic[1],
        fontWeight: '500'
    },
    viewDetail: {
        flexDirection: 'row',
        alignItems: 'flex-start',
        paddingVertical: 8,
    },
    txtDetail: {
        fontFamily: Fonts.family.SFProDisplay,
        color: Colors.neutral[2],
        fontSize: 12,
        width: '30%',
    },
    txtContentDetail: {
        fontFamily: Fonts.family.SFProDisplay,
        fontSize: 12,
        width: DV_WIDTH * 0.6,
        marginLeft: 16,
    },
    txtRating: {
        fontSize: 24,
        fontWeight: '500',
        marginRight: 8,
        fontFamily: Fonts.family.SFProDisplay,
    },
    viewBottom: {
        position: 'absolute',
        bottom: 0,
        justifyContent: 'space-between',
        alignItems: 'center',
        right: 0,
        left: 0,
        flexDirection: 'row',
        padding: 12,
        backgroundColor: '#fff',
        borderTopColor: Colors.border.Gray,
        borderTopWidth: 1,
        paddingBottom: 20
    },
    btnAddBag: {
        width: (DV_WIDTH - 24) / 2 - 12,
        borderWidth: 1,
        borderColor: Colors.primary[1],
        height: 40,
        alignItems: 'center',
        justifyContent: 'center',
        borderRadius: 4,
    },
    btnBuyNow: {
        width: (DV_WIDTH - 24) / 2 - 12,
        backgroundColor: Colors.primary[1],
        height: 40,
        alignItems: 'center',
        justifyContent: 'center',
        borderRadius: 4,
    }
});

export default styles;
