import { Colors } from "app-assets";
import { hitSlop } from "core-assets";
import { observer } from "mobx-react";
import * as React from 'react';
import { Dimensions, Image, StyleSheet, Text, TouchableOpacity, View } from "react-native";
import Icon from "react-native-vector-icons/Ionicons";
const width = Dimensions.get('window').width;

interface IProps {
    item: any;
    onSelect: (item) => void;
    isSelect?: boolean;
}
export const ItemProduct = observer(({ item, onSelect, isSelect }: IProps) => {
    return (
        <View style={styles.container}>
            <Image style={styles.image}
                source={{ uri: item.logo }} />
            <View style={styles.viewContent}>
                <Text style={{ marginBottom: 4, fontWeight: '700' }}>{item.name}</Text>
                <Text style={{ marginBottom: 4, fontSize: 12, }}>SKU: {item.sku}</Text>
            </View>
            <View style={styles.viewAction}>
                <TouchableOpacity hitSlop={hitSlop} onPress={() => onSelect(item)}>
                    {isSelect ?
                        <Icon name="checkbox-outline" size={24} color={Colors.primary[1]} />
                        :
                        <Icon name="square-outline" size={24} />
                    }

                </TouchableOpacity>
                {/* <Checkbox defaultIsChecked={isSelect} value={item.sku} onChange={() => onSelect(item)} /> */}
            </View>
        </View>
    );
})


const styles = StyleSheet.create({
    container: {
        flexDirection: 'row',
        alignItems: 'center',
        paddingVertical: 8,
        borderBottomWidth: 1,
        borderColor: Colors.border.Gray,
        paddingHorizontal: 16,
    },
    viewContent: {
        marginLeft: 16,
        flex: 1,
    },
    image: {
        width: 50,
        height: 50,
        resizeMode: 'cover'
    },
    viewAction: {
        flexDirection: 'row',
        justifyContent: 'center',
        alignItems: 'center',
    }
})