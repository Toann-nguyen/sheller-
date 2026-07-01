import { Colors, Fonts } from 'app-assets';
import React from 'react';
import { StyleProp, StyleSheet, Text, TextStyle, View, ViewStyle } from 'react-native';
import { IconBase } from './icon-base';
interface IProps {
    text: string;
    icon: string;
    iconSize?: number;
    iconColor?: string;
    textStyle?: StyleProp<TextStyle> | undefined;
    style?: StyleProp<ViewStyle> | undefined;
    numberOfLines?: number
}
export const TextIconBase = ({ icon, text, iconSize, iconColor, textStyle, style, numberOfLines }: IProps) => {
    return (
        <View style={[styles.container, style]}>
            <IconBase name={icon} size={iconSize} color={iconColor || Colors.neutral[1]} />
            <Text numberOfLines={numberOfLines} style={[{ fontFamily: Fonts.family.SFProDisplay, marginLeft: 8 }, textStyle]}>{text}</Text>
        </View>
    );
}

const styles = StyleSheet.create({
    container: {
        flexDirection: 'row',
        alignItems: 'center',
    },
    viewInput: {
        flexDirection: 'row',
        alignItems: 'center',
        backgroundColor: Colors.background.white,
        height: "100%",
        flex: 1,
        // width: "100%",
        borderRadius: 8,
        paddingHorizontal: 16,
    },
    input: {
        // width: "100%",
        height: "100%",
        paddingHorizontal: 4,
    }
})