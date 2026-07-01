import { Colors, Fonts } from 'app-assets';
import React from 'react';
import { StyleProp, StyleSheet, Text, TextStyle, View, ViewStyle } from 'react-native';
import Icon from 'react-native-vector-icons/Ionicons';
interface IProps {
    text: string;
    icon: string;
    iconStyle?: StyleProp<TextStyle> | undefined;
    textStyle?: StyleProp<TextStyle> | undefined;
    style?: StyleProp<ViewStyle> | undefined;
}
export const TextIcon = ({ icon, text, iconStyle, textStyle, style }: IProps) => {
    return (
        <View style={[styles.container, style]}>
            <Icon name={icon} size={20} style={[{ marginRight: 4 }, iconStyle as any]} />
            <Text style={[{ fontFamily: Fonts.family.SFProDisplay }, textStyle]}>{text}</Text>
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