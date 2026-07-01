import { Colors, Fonts, fontStyles } from "app-assets";
import { currencyFormat, currencyFormatToInt } from "app-common";
import { CURRENCY_MONEY, hitSlop } from "core-assets";
import { BagSchemaModel } from "core-realm";
import { IProduct } from "core-server";
import { observer } from "mobx-react";
import { Input, Row, Stack } from "native-base";
import * as React from 'react';
import { Image, StyleSheet, Text, TouchableOpacity, View } from "react-native";
import Icon from "react-native-vector-icons/Ionicons";
interface IProps {
    item: BagSchemaModel;
    product: IProduct;
    onRemove: () => void;
}
export const ItemProductInPOSBag = observer(({ product, item, onRemove }: IProps) => {
    const onRemoveTotal = () => {
        item.config!.qty--;
    }

    const onAddTotal = () => {
        item.config!.qty++;
    }

    const onChangeQty = (value) => {
        if (!value || value === 0) {
            item.config!.qty = 1;
        } else
            item.config!.qty = Number(value)
    }

    let typeString = item.config?.counting_unit_name;
    if (product?.children && product?.children.length > 0) {
        item.config?.configurable_attribute?.forEach((obj, index) => {
            typeString += ", " + product?.configurable_attributes[index].values[obj]
        });
    }

    const onChangeDiscount = (value) => {
        let newValue = value.length === 0 ? 0 : value;
        let lastPrice = (item.config?.price || 0) * item.config!.qty;
        if (currencyFormatToInt(newValue) > Number(lastPrice) + totalTax) {
            item.config!.discount = lastPrice + totalTax;
        } else
            item.config!.discount = currencyFormatToInt(newValue)
    }

    let price = (item.config?.price || 0) * item.config!.qty;
    if (item.config?.discount && price > 0) {
        price = price - item.config?.discount;
    }
    let totalTax = item.config!.taxes!.map(x => x.rate * item.config?.price! / 100).reduce((partialSum, a) => partialSum + a, 0) * item.config!.qty;

    return (
        <Stack borderRadius={4} shadow={3} m={3} backgroundColor="#fff">
            <Stack style={{
                flex: 1,
                flexDirection: 'row', alignItems: 'flex-start', marginHorizontal: 12, paddingVertical: 12,
                borderBottomWidth: 1, borderColor: Colors.border.Gray
            }}>
                <Stack flexDirection={'row'} alignItems="center">
                    <Image source={{ uri: product?.logo }} style={{ width: 68, height: 68, resizeMode: 'cover', borderRadius: 4 }} />
                </Stack>
                <Stack flex={1} marginLeft={4} space={1} alignItems="flex-start">
                    <Text numberOfLines={2} style={fontStyles.title}>{product.name}</Text>
                    <Text style={styles.txtSub}>SKU: {product.sku}</Text>
                    <TouchableOpacity disabled
                        style={styles.btnSelectOption}
                    >
                        <Text numberOfLines={1} style={styles.txtSub}>{typeString}</Text>
                        {/* <Icon name="chevron-down-outline" color={Colors.neutral[2]} size={14} style={{ marginLeft: 4 }} /> */}
                    </TouchableOpacity>
                    <Text style={styles.txtPrice}>{currencyFormat(item.config?.price)} {CURRENCY_MONEY.VND}</Text>
                    <Row width={"100%"} justifyContent={"space-between"} flex={1}>
                        <View style={{ width: 90, borderRadius: 4, flexDirection: 'row', alignItems: 'center' }}>
                            <TouchableOpacity hitSlop={hitSlop}
                                disabled={item.config?.qty === 1}
                                onPress={() => onRemoveTotal()}
                                style={{ borderColor: Colors.primary[1], width: 20, height: 20, justifyContent: 'center', alignItems: 'center', borderWidth: 1, borderRadius: 4, }}>
                                <Icon name="remove" color={Colors.primary[1]} />
                            </TouchableOpacity>
                            <Input maxLength={3} width={12} textAlign="center" variant={"unstyled"} keyboardType="number-pad" value={String(item.config?.qty)}
                                onChangeText={(value) => { onChangeQty(value) }} />
                            <TouchableOpacity hitSlop={hitSlop}
                                onPress={() => { onAddTotal() }}
                                style={{ borderColor: Colors.primary[1], width: 20, height: 20, justifyContent: 'center', alignItems: 'center', borderWidth: 1, borderRadius: 4, }}>
                                <Icon name="add" color={Colors.primary[1]} />
                            </TouchableOpacity>
                        </View>
                        <TouchableOpacity
                            hitSlop={hitSlop}
                            onPress={() => onRemove()}
                        >
                            <Text style={styles.txtDelete}>Xóa</Text>
                        </TouchableOpacity>
                    </Row>
                </Stack>
            </Stack>
            <Stack p={3}>
                {item.config?.taxes?.map((tax, i) =>
                    <Row justifyContent={"space-between"} alignItems="center">
                        <Text style={styles.txtSub}>{tax.name}</Text>
                        <Text style={styles.txtSub}>{currencyFormat(tax.rate * item.config?.price! / 100 * item.config?.qty!)} {CURRENCY_MONEY.VND}</Text>
                    </Row>
                )}
                <Row justifyContent={"space-between"} alignItems="center">
                    <Text style={styles.txtSub}>Chiết khấu</Text>
                    <Stack flex={1} flexDirection={'row'} alignItems="center" >
                        <Input
                            flex={1}
                            placeholderTextColor={Colors.neutral[5]}
                            style={styles.input}
                            variant={'unstyled'}
                            placeholder="Nhập tiền chiết khấu"
                            underlineColorAndroid="transparent"
                            keyboardType="number-pad"
                            onChangeText={onChangeDiscount}
                            value={item.config?.discount && !isNaN(item.config?.discount) && String(item.config?.discount) !== "0" ?
                                currencyFormat(item.config?.discount) : ""}
                        >
                        </Input>
                        {item.config?.discount && item.config?.discount.toString() !== "0" &&
                            <Text style={fontStyles.sub}> {CURRENCY_MONEY.VND}</Text>
                        }
                    </Stack>
                </Row>
                <Stack flexDirection={'row'} justifyContent="space-between">
                    <Text style={fontStyles.sub}>Tổng ({item.config?.qty} sản phẩm)</Text>
                    <Text style={fontStyles.sub}>{currencyFormat(price + totalTax)} {CURRENCY_MONEY.VND}</Text>
                </Stack>
            </Stack>
        </Stack>
    );
})


const styles = StyleSheet.create({
    container: {
    },
    txtName: {
        fontFamily: Fonts.family.SFProDisplay,
        fontWeight: '500',
    },
    txtSub: {
        fontFamily: Fonts.family.SFProDisplay,
        fontSize: Fonts.size.Small,
        color: Colors.neutral[2]
    },
    txtPrice: {
        fontFamily: Fonts.family.SFProDisplay,
        fontWeight: '500',
        color: Colors.semantic[1]
    },
    txtDelete: {
        color: Colors.semantic[1],
        fontFamily: Fonts.family.SFProDisplay,
        fontWeight: '500'
    },
    btnSelectOption: {
        height: 20,
        // paddingHorizontal: 8,
        justifyContent: 'center',
        alignItems: 'center',
        // backgroundColor: Colors.background2[2],
        maxWidth: 180,
        flexDirection: 'row',
    },
    input: {
        textAlign: 'right',
        fontFamily: Fonts.family.SFProDisplay,
        marginRight: -12,
        fontSize: 12,
        color: Colors.neutral[2]
    },
})