import { Colors } from "app-assets";
import { ColorsBase } from "core-assets";
import { Platform, StyleSheet } from "react-native";
import Fonts from "./fonts";
let isIos = Platform.OS === 'ios';
const fontFamilyStyle = {
    medium: isIos ? 'SF Pro Display' : 'SF-Pro-Display-Semibold',
    semibold: isIos ? 'SF Pro Display' : 'SF-Pro-Display-Bold',
    bold: isIos ? 'SF Pro Display' : 'SF-Pro-Display-Heavy',
    heavy: isIos ? 'SF Pro Display' : 'SF-Pro-Display-Heavy',
}

const globalStyles = StyleSheet.create({

})

const fontStyles = StyleSheet.create({
    primary: {
        // fontFamily: fontFamilyStyle.medium,
        fontWeight: '500',
        fontFamily: fontFamilyStyle.medium,
        color: Colors.primary[1]
    },
    primarySmall: {
        // fontFamily: fontFamilyStyle.medium,
        fontFamily: Fonts.family.SFProDisplay,
        color: Colors.primary[1],
        fontSize: 12,
    },
    titlePrimary: {
        // fontFamily: fontFamilyStyle.medium,
        fontWeight: '500',
        fontFamily: fontFamilyStyle.medium,
        color: Colors.primary[1]
    },
    titlePrimaryLarge: {
        // fontFamily: fontFamilyStyle.medium,
        fontWeight: '500',
        fontFamily: fontFamilyStyle.medium,
        color: Colors.primary[1],
        fontSize: 16,
    },
    titleLarge: {
        fontFamily: fontFamilyStyle.medium,
        // fontFamily: Fonts.family.SFProDisplay,
        fontWeight: '500',
        fontSize: 16,
        color: Colors.neutral[1],
    },
    titleVeryLarge: {
        fontFamily: fontFamilyStyle.medium,
        // fontFamily: Fonts.family.SFProDisplay,
        fontWeight: '500',
        fontSize: 18,
        color: Colors.neutral[1],
    },
    title: {
        fontFamily: fontFamilyStyle.medium,
        fontWeight: '500',
        color: Colors.neutral[1]
    },
    title2: {
        // fontFamily: Fonts.family.SFProDisplay,
        fontWeight: '500',
        fontFamily: fontFamilyStyle.semibold,
        color: Colors.neutral[1]
    },
    subBase: {
        fontFamily: Fonts.family.SFProDisplay,
        fontSize: 12,
        color: Colors.neutral[1]
    },
    sub: {
        fontFamily: Fonts.family.SFProDisplay,
        fontSize: 12,
        color: Colors.neutral[2],
        lineHeight: 16,
    },
    verySmallSub: {
        fontFamily: Fonts.family.SFProDisplay,
        fontSize: 8,
        color: Colors.neutral[2]
    },
    verySmall: {
        fontFamily: Fonts.family.SFProDisplay,
        fontSize: 10,
        color: Colors.neutral[2]
    },
    verySmallBase: {
        fontFamily: Fonts.family.SFProDisplay,
        fontSize: 10,
        color: Colors.neutral[1]
    },
    subItalic: {
        fontFamily: Fonts.family.SFProDisplay,
        fontSize: 12,
        color: Colors.neutral[2],
        fontStyle: 'italic',
    },
    subBlack: {
        fontFamily: Fonts.family.SFProDisplay,
        fontSize: 12,
        color: Colors.neutral[1]
    },
    sub5: {
        fontFamily: Fonts.family.SFProDisplay,
        fontSize: 12,
        color: Colors.neutral[5]
    },
    txtPrice: {
        // fontFamily: Fonts.family.SFProDisplay,
        color: Colors.semantic[1],
        fontWeight: '500',
        fontFamily: fontFamilyStyle.medium,
    },
    txtPriceLarge: {
        fontFamily: fontFamilyStyle.semibold,
        // fontFamily: Fonts.family.SFProDisplay,
        color: Colors.semantic[1],
        fontWeight: '600',
        fontSize: 16,
    },
    txtPriceXL: {
        fontFamily: fontFamilyStyle.semibold,
        // fontFamily: Fonts.family.SFProDisplay,
        color: Colors.semantic[1],
        fontWeight: '600',
        fontSize: 18,
    },
    txtNormal: {
        fontFamily: Fonts.family.SFProDisplay,
        color: Colors.neutral[1]
    },
    txtNeutral2: {
        fontFamily: Fonts.family.SFProDisplay,
        color: Colors.neutral[2]
    },
    txtNeutral2Large: {
        fontFamily: Fonts.family.SFProDisplay,
        color: Colors.neutral[2],
        fontSize: 16,
    },
    txtNeutral5Large: {
        fontFamily: fontFamilyStyle.medium,
        // fontFamily: Fonts.family.SFProDisplay,
        color: Colors.neutral[5],
        fontSize: 16,
        fontWeight: '500',
    },
    txtNeutral5: {
        fontFamily: Fonts.family.SFProDisplay,
        color: Colors.neutral[5],
    },
    txtWhiteLarge: {
        fontFamily: fontFamilyStyle.medium,
        // fontFamily: Fonts.family.SFProDisplay,
        color: "#fff",
        fontSize: 16,
        fontWeight: '500',
    },
    txtWhite: {
        fontFamily: Fonts.family.SFProDisplay,
        color: "#fff",
    },
    txtWhiteSub: {
        fontFamily: Fonts.family.SFProDisplay,
        color: "#fff",
        fontSize: 12
    },
    txtSubError: {
        fontFamily: Fonts.family.SFProDisplay,
        fontSize: 12,
        color: Colors.semantic[1]
    },
    txtError: {
        fontFamily: Fonts.family.SFProDisplay,
        color: Colors.semantic[1]
    },
    subItalicOrange: {
        fontFamily: Fonts.family.SFProDisplay,
        fontSize: 12,
        color: Colors.semantic[6],
        fontStyle: 'italic',
    },
    subOrange: {
        fontFamily: Fonts.family.SFProDisplay,
        fontSize: 12,
        color: Colors.semantic[6],
    },
    txtOrange: {
        fontFamily: Fonts.family.SFProDisplay,
        color: ColorsBase.orange[400],
    },
    txtOrangeLarge: {
        color: Colors.semantic[6],
        fontSize: 16,
        fontFamily: fontFamilyStyle.medium,
        fontWeight: '500',
    },
    txtSubLink: {
        fontFamily: Fonts.family.SFProDisplay,
        fontSize: 12,
        color: Colors.semantic[5]
    },
    txtLink: {
        fontFamily: Fonts.family.SFProDisplay,
        color: Colors.semantic[5]
    },
    txtWarning: {
        fontFamily: Fonts.family.SFProDisplay,
        color: Colors.semantic[3]
    },

    txtBlue: {
        fontFamily: Fonts.family.SFProDisplay,
        color: ColorsBase.blue[600]
    },
})

export { fontStyles, globalStyles };

