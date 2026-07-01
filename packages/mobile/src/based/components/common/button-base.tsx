import { Colors, fontStyles } from 'app-assets';
import React from 'react';
import { StyleProp, StyleSheet, Text, TouchableOpacity, ViewStyle } from 'react-native';
let templates = {
    "PRIMARY": {
        backgroundColor: Colors.primary[1],
        textColor: "#fff",
        backgroundColorDisabled: Colors.neutral[3]
    },
    "BASE": {
        backgroundColor: Colors.neutral[2],
        textColor: "#fff",
        backgroundColorDisabled: Colors.neutral[3]
    },
    'RED': {
        backgroundColor: Colors.semantic[2],
        textColor: "#fff",
        backgroundColorDisabled: Colors.neutral[3]
    }
}
interface IProps {
    label: string;
    onPress?: () => void;
    template?: "BASE" | "PRIMARY" | 'RED';
    style?: StyleProp<ViewStyle>;
    disabled?: boolean;
    leftIcon?: React.ReactNode;
}
export const ButtonBase = ({ leftIcon, disabled, label, onPress, template, style }: IProps) => {
    let backgroundColor = templates[template || "BASE"].backgroundColor;
    let textColor = templates[template || "BASE"].textColor;
    if (disabled) {
        backgroundColor = templates[template || "BASE"].backgroundColorDisabled;
    }
    return (
        <TouchableOpacity style={[styles.container, { backgroundColor }, style]}
            onPress={onPress}
            disabled={disabled}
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
        backgroundColor: Colors.primary[1],
        borderRadius: 4,
    },

})