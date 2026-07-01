import React from 'react';
import { View, TouchableOpacity, Text, Image, StyleSheet, TextInput } from 'react-native';
import Icon from 'react-native-vector-icons/Ionicons';
import { Colors, Images } from 'app-assets';
import { observer } from 'mobx-react';
interface IProps {
    onChange: (value) => void;
}
export const Search = observer(({ onChange }: IProps) => {

    return (
        <View style={[styles.container]}>
            <Icon name='search' size={20} color={Colors.neutral[2]} />
            <TextInput placeholder='Tìm kiếm chức năng'
                placeholderTextColor={Colors.neutral[2]}
                onChangeText={(value) => onChange(value)}
                style={{ width: '100%', height: '100%', marginLeft: 8 }} />
        </View>
    );
})
const styles = StyleSheet.create({
    container: {
        // width: '100%',
        height: 40,
        borderWidth: 1,
        borderColor: Colors.background2[3],
        borderRadius: 4,
        paddingHorizontal: 4,
        marginHorizontal: 12,
        marginVertical: 8,
        flexDirection: 'row',
        alignItems: 'center',
    }
})
