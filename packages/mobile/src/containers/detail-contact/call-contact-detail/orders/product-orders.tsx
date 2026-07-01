import { Colors } from "app-assets";
import { BuilderPrice, tronLog } from "app-common";
import { PickerCustom } from "app-component";
import { CURRENCY_MONEY, hitSlop } from "core-assets";
import { ISaleOrderItem } from "core-server";
import { observer } from 'mobx-react';
import { Input } from "native-base";
import * as React from 'react';
import { Image, StyleSheet, Text, TouchableOpacity, View } from "react-native";
import Icon from "react-native-vector-icons/Ionicons";
interface IProps {
    item: ISaleOrderItem;
    onAdd: () => void;
    onRemove: () => void;
    onRemoveItem: () => void;
    typeCustomer: number;
    forceUpdate: () => void;
}
export const ProductOrders = observer(({ item, onAdd, onRemove, onRemoveItem, typeCustomer, forceUpdate }: IProps) => {
    const pickerRef = React.useRef<any>();
    let dataType = item.product?.counting_units?.map((item) => {
        return {
            type: item.id,
            label: item.name
        }
    })

    const onSelectType = (value) => {
        item.counting_unit_id = Number(value)
        item.counting_unit_name = item.product?.counting_units?.find(x => x.id === value)?.name;

        item.price = BuilderPrice(item.product?.price_settings, typeCustomer, item.counting_unit_id)
        item.real_price = item.price
        forceUpdate()
    }

    React.useEffect(() => {
        item.price = BuilderPrice(item.product?.price_settings, typeCustomer, item.counting_unit_id)
        item.real_price = item.price
        forceUpdate()
    }, [typeCustomer])
    tronLog('item.counting_unit_id', item.counting_unit_id, item.counting_unit_name)
    return (
        <View style={{ borderBottomWidth: 1, paddingVertical: 8 }}>
            <View style={{ flexDirection: 'row', alignItems: 'flex-start', justifyContent: 'space-between' }}>
                <View style={{ flexDirection: 'row', }}>
                    <Image source={{ uri: item.product?.cover }} style={{ width: 50, height: 50 }} />
                    <View style={{ flexDirection: 'column', alignItems: 'flex-start', justifyContent: 'flex-start', marginLeft: 8 }}>
                        <Text style={{ fontSize: 12 }}>{item.name}</Text>
                    </View>
                </View>
                <TouchableOpacity hitSlop={hitSlop} onPress={onRemoveItem}>
                    <Icon name="trash" size={24} color={Colors.text.Gray} />
                </TouchableOpacity>
            </View>
            <View style={{ flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between' }}>
                <View style={{ flexDirection: "row", alignItems: 'center' }}>
                    {item.counting_unit_id &&
                        <>
                            <Text style={{ fontSize: 10, marginRight: 4, }}>Đơn vị tính: </Text>
                            <TouchableOpacity hitSlop={hitSlop} style={{ flexDirection: 'row', alignItems: 'center' }} onPress={() => pickerRef?.current?.open()}>
                                <Text>{item.counting_unit_name}</Text>
                                <Icon name="caret-down-outline" />
                            </TouchableOpacity>
                        </>
                    }
                </View>

                <View style={{ borderWidth: 1, borderRadius: 8, flexDirection: 'row', }}>
                    <TouchableOpacity hitSlop={hitSlop}
                        disabled={item.qty_ordered === 1}
                        onPress={onRemove}
                        style={{ width: 30, justifyContent: 'center', alignItems: 'center', borderRightWidth: 1, }}>
                        <Icon name="remove" />
                    </TouchableOpacity>
                    <Text style={{ width: 30, textAlign: 'center', paddingVertical: 4 }}>
                        {item.qty_ordered}
                    </Text>
                    <TouchableOpacity hitSlop={hitSlop}
                        onPress={onAdd}
                        style={{ width: 30, justifyContent: 'center', alignItems: 'center', borderLeftWidth: 1 }}>
                        <Icon name="add" />
                    </TouchableOpacity>
                </View>

            </View>
            <View style={{ alignItems: 'center', flexDirection: 'row', justifyContent: 'flex-end', marginTop: 8 }}>
                <Text>Giá bán: </Text>
                <Input keyboardType="number-pad" w={"1/2"} textAlign="right"
                    borderColor={item.real_price === 0 ? "red.500" : 'gray.500'}
                    onChangeText={(value) => {
                        if (isNaN(Number(value))) {
                            item.real_price = 0;
                            forceUpdate()
                            return;
                        }
                        item.real_price = Number(value)
                        forceUpdate()
                    }}>
                    {String(item.real_price || 0)}
                </Input>
                <Text> {CURRENCY_MONEY.VND}</Text>
            </View>
            {item.counting_unit_id && item.product?.counting_units && item.product?.counting_units?.length > 0 &&
                <PickerCustom ref={pickerRef}
                    data={dataType}
                    onSelect={onSelectType}
                    value={String(item.counting_unit_id)}
                />
            }
        </View>
    );
})


const styles = StyleSheet.create({
    container: {
        // paddingHorizontal: 16,
        marginBottom: 16,
    },
    tabHeader: {
        height: 35,
        backgroundColor: Colors.background.LightGray2,
        justifyContent: 'space-between',
        alignItems: 'center',
        paddingHorizontal: 16,
        flexDirection: 'row',

    },
    txt: {
        fontSize: 12,
        marginTop: 16,
        marginBottom: 8,
    },
    txtSub: {
        fontSize: 10,
    },
    input: {
        fontSize: 12,
        borderWidth: 1,
        borderColor: Colors.border.GrayIcon,
    },
    btnSuggest: {
        backgroundColor: Colors.background.LightGray2,
        paddingHorizontal: 8,
        paddingVertical: 4,
        marginLeft: 8
    },
    viewSuggest: {
        flexDirection: 'row',
        alignItems: 'center',
        marginTop: 8,
        marginBottom: 16,
    }
})