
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
    label?: string | React.ReactChild;
    disabled?: boolean;
}
export const CheckBoxOutline = ({ disabled, template, isChecked, labelStyle, onPress, label }: IProps) => {
    let iconColorActive = templates[template || "BASE"].iconColorActive;
    let iconColor = templates[template || "BASE"].iconColor;

    return (
        <TouchableOpacity disabled={disabled} onPress={onPress}>
            <Stack flexDirection={'row'} alignItems="center">
                <Icon name={isChecked ? 'ios-checkbox-outline' : 'square-outline'} size={18} color={isChecked ? iconColorActive : iconColor} style={{ marginRight: 8 }} />
                <Text style={[fontStyles.txtNormal, labelStyle]}>{label}</Text>
            </Stack>
        </TouchableOpacity>
    );
}