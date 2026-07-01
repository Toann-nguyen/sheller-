import { Colors, fontStyles } from 'app-assets';
import React from 'react';
import { StyleProp, StyleSheet, Text, TouchableOpacity, ViewStyle } from 'react-native';
let templates = {
    "PRIMARY": {
        borderColor: Colors.primary[1],
    },
    "BASE": {
        borderColor: Colors.neutral[2],
    },
    'RED': {
        borderColor: Colors.semantic[1],
    }
}
interface IProps {
    label: string;
    onPress?: () => void;
    template?: "BASE" | "PRIMARY" | 'RED';
    style?: StyleProp<ViewStyle>;
    leftIcon?: React.ReactNode;
}
export const ButtonOutline = ({ leftIcon, label, onPress, template, style }: IProps) => {
    let borderColor = templates[template || "BASE"].borderColor;
    let textColor = templates[template || "BASE"].borderColor;
    return (
        <TouchableOpacity style={[styles.container, { borderColor }, style]}
            onPress={onPress}
        >
            {leftIcon && leftIcon}
            <Text style={[fontStyles.txtWhiteLarge, { color: textColor }]}>{label}</Text>
        </TouchableOpacity>
    );
}

const styles = StyleSheet.create({
    container: {
        flexDirection: 'row',
        alignItems: 'center',
        width: '100%',
        height: 48,
        justifyContent: 'center',
        borderRadius: 4,
        borderWidth: 1,
        backgroundColor: '#fff'
    },

})