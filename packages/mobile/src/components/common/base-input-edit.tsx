import { Colors } from 'app-assets';
import { tronLog } from 'app-common';
import { Input, Stack } from 'native-base';
import { VariantType } from 'native-base/lib/typescript/components/types';
import React, { useEffect, useState } from 'react';
import { KeyboardTypeOptions, Linking, StyleProp, StyleSheet, Text, TextStyle, TouchableOpacity, ViewStyle } from 'react-native';
import { IconBase } from './icon-base';

interface IProps {
    value?: string;
    style?: StyleProp<TextStyle>;
    placeholder?: string;
    onChangeText?: (value) => void;
    styleText?: StyleProp<TextStyle>;
    keyboardType?: KeyboardTypeOptions | undefined;
    editable?: boolean;
    variant?: VariantType<'Input'>;
    openLink?: boolean;
    styleView?: StyleProp<ViewStyle>;
}
export const InputEditing = ({ styleView, openLink, variant, onChangeText, value, placeholder, style, styleText, keyboardType, editable }: IProps) => {
    const [data, setData] = useState<string>("");
    const [editing, setEditing] = useState<boolean>(false);
    tronLog('value', value)
    useEffect(() => {
        if (!value || value.length === 0) {
            setEditing(true);
        } else {
            setData(data)
        }
    }, [value])

    const onOpenLink = () => {
        Linking.openURL(data)
    }

    return (
        <>
            {!editing &&
                <Stack style={styleView} flexDirection={"row"} alignItems="center">
                    <TouchableOpacity disabled={!!openLink} onPress={() => onOpenLink()}>
                        <Text style={styleText}>{data}</Text>
                    </TouchableOpacity>

                    <TouchableOpacity>
                        <IconBase name='edit-outline' size={14} color={Colors.neutral[2]} />
                    </TouchableOpacity>
                </Stack>

            }
            {editing &&
                <Input placeholder={placeholder}
                    variant={variant || "unstyled"}
                    padding={0}
                    style={style}
                    value={data}
                    onChangeText={(value) => setData(value)}
                    onEndEditing={() => {
                        onChangeText && onChangeText(data)
                        if (data.length > 0)
                            setEditing(false)
                    }}
                    onBlur={() => {
                        onChangeText && onChangeText(data)
                        if (data.length > 0)
                            setEditing(false)
                    }}
                    keyboardType={keyboardType}
                    editable={editable}
                />
            }
        </>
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