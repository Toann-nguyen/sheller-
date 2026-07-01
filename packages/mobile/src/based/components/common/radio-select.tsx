
import { Colors, fontStyles } from 'app-assets';
import { Stack } from 'native-base';
import React from 'react';
import { StyleProp, Text, TextStyle, TouchableOpacity } from 'react-native';
import Icon from 'react-native-vector-icons/Ionicons';
let templates = {
    "PRIMARY": {
        iconColorActive: Colors.primary[1],
        iconColor: Colors.neutral[2],
    },
    "BASE": {
        iconColorActive: Colors.neutral[2],
        iconColor: Colors.neutral[2],
    }
}

interface IProps {
    isChecked?: boolean;
    labelStyle?: StyleProp<TextStyle>;
    template?: "BASE" | "PRIMARY";
    onPress?: () => void;
    label: string;
    disabled?: boolean;
}
export const RadioSelect = ({ disabled, template, isChecked, labelStyle, onPress, label }: IProps) => {
    let iconColorActive = templates[template || "BASE"].iconColorActive;
    let iconColor = templates[template || "BASE"].iconColor;

    return (
        <TouchableOpacity onPress={onPress} disabled={disabled}>
            <Stack flexDirection={'row'} alignItems="center" opacity={disabled ? 0.6 : 1}>
                <Icon name={isChecked ? 'radio-button-on-outline' : "ellipse-outline"} size={18}
                    color={isChecked ? iconColorActive : iconColor} style={{ marginRight: 8 }} />
                <Text style={[fontStyles.txtNormal, labelStyle]}>{label}</Text>
            </Stack>
        </TouchableOpacity>
    );
}