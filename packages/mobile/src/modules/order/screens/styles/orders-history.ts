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
    menu: {
        // shadowColor: "#000",
        // shadowOffset: {
        //     width: 0,
        //     height: 2,
        // },
        // shadowOpacity: 0.25,
        // shadowRadius: 3.84,
        // elevation: 5,
        // backgroundColor: '#fff',
        // borderWidth: 1,
        // borderRadius: 8,
        justifyContent: 'center',
        alignItems: 'center',
        width: width / 4,
        height: 100,
        marginBottom: 16,
        paddingHorizontal: 8,
        paddingBottom: 0,
    },
    iconMenu: {
        fontSize: 26,
        marginBottom: 12,
    },
    txtMenu: {
        height: 30,
        fontSize: 10,
        textAlign: 'center'
    },
    image: {
        width: width,
        height: width * 3 / 4,
        resizeMode: 'cover',
        position: 'absolute'
    },
    viewLogo: {
        backgroundColor: '#fff',
        width: 50,
        height: 50,
        borderRadius: 25,
        justifyContent: 'center',
        alignItems: 'center',
        marginRight: 8,
        shadowColor: "#000",
        shadowOffset: {
            width: 0,
            height: 2,
        },
        shadowOpacity: 0.25,
        shadowRadius: 3.84,
        elevation: 5,
    },
    header: {
        flexDirection: 'row',
        alignItems: 'center',
        paddingHorizontal: 16,
        marginVertical: 16,
    },
    iconLogo: {
        width: 35,
        height: 35,
        resizeMode: 'contain',
        // borderRadius:25,
    },
    txtHeader: {
        color: '#fff'
    },
    dashboard: {
        height: 100,
        backgroundColor: '#fff',
        width: "100%",
        marginBottom: 32,
        shadowColor: "#000",
        shadowOffset: {
            width: 0,
            height: 2,
        },
        shadowOpacity: 0.25,
        shadowRadius: 3.84,
        elevation: 5,
        borderRadius: 16,
    },
    subTitle: {
        fontSize: 12,
    },
    item: {
        marginHorizontal: 16,
        paddingVertical: 8,
        borderBottomWidth: 1,
        borderColor: Colors.border.Gray
    },
    txtCode: {
        color: Colors.text.Blue,
    },
    txtPrice: {
        color: Colors.text.Orange
    }
});

export default styles;
