import { Colors, Fonts } from 'app-assets';
import { DV_HEIGHT } from 'app-common';
import { Dimensions, StyleSheet } from 'react-native';

const { width } = Dimensions.get('window');

const styles = StyleSheet.create({
    container: {
        // flex: 1,
        backgroundColor: Colors.background.WHITE,
        width: '100%',
        height: DV_HEIGHT * 0.85,
        borderTopLeftRadius: 8,
        borderTopRightRadius: 8,
    },
    header: {
        // height: 80,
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
        fontFamily: Fonts.family.SFProDisplay
    },
    viewSubHeader: {
        flexDirection: 'row',
        alignItems: 'center',
        marginTop: 8,
    },

});

export default styles;


