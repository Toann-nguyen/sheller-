import { Colors, Fonts, fontStyles } from "app-assets";
import { currencyFormat } from "app-common";
import { CURRENCY_MONEY, hitSlop } from "core-assets";
import { DeleteProductCartUseCase, UpdateCartUseCase } from "core-modules";
import { ICountingUnit, IItemCart, IQuantityItemCart, QuantityItemCart } from "core-server";
import { useCoreStores } from "core-store";
import { observer } from "mobx-react";
import { Row, Stack } from "native-base";
import * as React from 'react';
import { DeviceEventEmitter, Dimensions, Image, StyleSheet, Text, TouchableOpacity, View } from "react-native";
import Icon from "react-native-vector-icons/Ionicons";
import { UpdateOptionInBagContainer } from "../../containers/products/update-option-in-bag";
import { ImageView } from "../common/ImageView";
const width = Dimensions.get('window').width;

interface IProps {
    item: IItemCart;
    isChecked?: boolean;
    onSelect: () => void;
    cartId: number;
    dataProduct: IItemCart[];
    forceUpdate: () => void;
    priceSetting?: any;
}
export const ItemProductInBag = observer(({ cartId, isChecked, forceUpdate, onSelect, item, dataProduct, priceSetting }: IProps) => {
    const { userStore } = useCoreStores();
    const [openUpdate, setUpdate] = React.useState(false);
    const [isOpenAttribute, setOpenAttribute] = React.useState(false);

    let typeString: string = "";
    if (item.product?.configurable_attributes && item.product?.configurable_attributes.length > 0 && item.product?.children && item.product?.children.length > 0) {
        item?.super_attributes?.forEach((obj, index) => {
            if (item.product?.configurable_attributes && item.product?.configurable_attributes[index]?.values)
                typeString += item.product?.configurable_attributes[index].values![obj]
            if (item!.super_attributes!.length - 1 !== index) {
                typeString += ", "
            }
        });
    }

    const onUpdate = async (config) => {
        let itemChild = item.product?.children?.find(x => JSON.stringify(x.options) === JSON.stringify(config))
        if (!itemChild) return;
        let temp: any = {};
        Object.assign(temp, item);
        temp.qty.map((obj) => {
            // let itemPrice = itemChild?.price_settings?.find(x => x.counting_unit_id === obj.counting_unit_id && x.customer_group_id === priceTarget);
            let itemPrice = itemChild?.price_settings?.find(x => x.counting_unit_id === obj.counting_unit_id);
            obj.price = itemPrice?.price;
        })
        temp.super_attributes = config;
        temp.product = undefined;
        temp.child_id = itemChild?.id;
        const uc = new UpdateCartUseCase(cartId, temp);
        let res = await uc.process();
        if (res.Status) {
            item.super_attributes = temp.super_attributes;
            item.qty = temp.qty;
            item.child_id = itemChild?.id;
            setOpenAttribute(false);
        }
        forceUpdate();
    }

    const onRemoveQty = async (obj) => {
        let itemTemp: any = {};
        let quantityTemp: any = {};
        Object.assign(itemTemp, item);
        Object.assign(quantityTemp, obj);
        itemTemp.product = undefined;
        quantityTemp.quantity -= 1;
        let result = itemTemp.qty.find(x => x.counting_unit_id === quantityTemp.counting_unit_id);
        result.quantity = quantityTemp.quantity;
        const uc = new UpdateCartUseCase(cartId, itemTemp);
        let res = await uc.process();
        if (res.Status) {
            obj.quantity = quantityTemp.quantity;
        }
        setOpenAttribute(false);
        forceUpdate();
    }

    const onAddQty = async (obj: IQuantityItemCart) => {
        let itemTemp: any = {};
        let quantityTemp: any = {};
        Object.assign(itemTemp, item);
        Object.assign(quantityTemp, obj);
        quantityTemp.quantity += 1;
        let result = itemTemp.qty.find(x => x.counting_unit_id === quantityTemp.counting_unit_id && x.customer_group_id === priceSetting);
        result.quantity = quantityTemp.quantity;
        itemTemp.product = undefined;
        const uc = new UpdateCartUseCase(cartId, itemTemp);
        let res = await uc.process();
        if (res.Status) {
            obj.quantity = quantityTemp.quantity;
        }
        setOpenAttribute(false);
        forceUpdate();
    }

    const onDelete = async () => {
        let uc = new DeleteProductCartUseCase(cartId, [item.id]);
        let res = await uc.process();
        if (res.Status) {
            DeviceEventEmitter.emit('refreshCart');
        }
    }

    const onAddUnit = (value) => {
        let temp = new QuantityItemCart()
        temp.counting_unit_id = value.counting_unit.id;
        temp.counting_unit_name = value.counting_unit.name;
        temp.quantity = value.quantity;
        let itemChild = item.product?.children?.find(x => JSON.stringify(x.options) === JSON.stringify(item.super_attributes))
        temp.price = itemChild?.price_settings?.find(x => x.counting_unit_id === temp.counting_unit_id && x.customer_group_id === priceSetting)?.price
        item.qty = [...item.qty, temp]
    }

    const onRemoveUnit = async (obj) => {
        item.qty = item.qty.filter(x => x.counting_unit_id !== obj.counting_unit_id);
        // const uc = new UpdateCartUseCase(cartId, item);
        // let res = await uc.process();
        // if (res.Status) {
        //     DeviceEventEmitter.emit('refreshCart');
        // }
        forceUpdate();
    }

    let dataUnit: ICountingUnit[] = [];
    item.product?.counting_units?.forEach((temp) => {
        if (!item?.qty.find(x => x.counting_unit_id === temp.id)) {
            dataUnit.push(temp)
        }
    })

    let excludeProduct = dataProduct?.filter(x => x.product_id === item.product_id && JSON.stringify(x.super_attributes) !== JSON.stringify(item.super_attributes))
    return (
        <>
            {openUpdate &&
                <UpdateOptionInBagContainer
                    isVisible={openUpdate}
                    onConfirm={onUpdate}
                    item={item}
                    onClose={() => setUpdate(false)}
                    excludeProduct={excludeProduct}
                />
            }
            <Stack style={{
                flexDirection: 'row', alignItems: 'flex-start', marginHorizontal: 12, paddingVertical: 12,
            }}>
                <Stack flexDirection={'row'} alignItems="center">
                    <TouchableOpacity hitSlop={hitSlop}
                        onPress={() => onSelect()}
                    >
                        <Icon name={!isChecked ? 'square-outline' : "checkbox"} size={20} color={isChecked ? Colors.primary[1] : Colors.neutral[1]} />
                    </TouchableOpacity>
                    {item.product?.image_ids && item.product?.image_ids?.length > 0 ?
                        <ImageView id={item.product?.image_ids[0]} style={{ width: 68, height: 68, resizeMode: 'cover', marginLeft: 8, borderRadius: 4 }} />
                        :
                        <Image style={{ width: 68, height: 68, resizeMode: 'cover', marginLeft: 8, borderRadius: 4 }}
                            source={{ uri: item.product?.cover }} />
                    }
                </Stack>
                <Stack flex={1} marginLeft={4} space={1} alignItems="flex-start">
                    <Text numberOfLines={2} style={fontStyles.title}>{item.product_name}</Text>
                    <Text style={styles.txtSub}>SKU: {item.sku}</Text>
                    <TouchableOpacity onPress={() => { setUpdate(true) }}
                        style={styles.btnSelectOption}
                    >
                        <Text numberOfLines={1} style={styles.txtSub}>{typeString}</Text>
                        <Icon name="chevron-down-outline" color={Colors.neutral[2]} size={14} style={{ marginLeft: 4 }} />
                    </TouchableOpacity>
                    {item?.qty?.map((obj, i) =>
                        <View key={i} style={{ flexDirection: 'row', alignItems: 'center', width: "100%", justifyContent: 'space-between' }}>
                            <Text style={styles.txtPrice}>{currencyFormat(obj?.price)} {CURRENCY_MONEY.VND}</Text>
                            <Row space={4}>
                                <Text> {obj.counting_unit_name}</Text>
                                <Row>
                                    <TouchableOpacity hitSlop={hitSlop}
                                        disabled={obj.quantity === 1}
                                        onPress={() => onRemoveQty(obj)}
                                        style={{ borderColor: Colors.primary[1], width: 20, height: 20, justifyContent: 'center', alignItems: 'center', borderWidth: 1, borderRadius: 4, }}>
                                        <Icon name="remove" color={Colors.primary[1]} />
                                    </TouchableOpacity>
                                    <Text style={{ width: 30, textAlign: 'center', paddingVertical: 3, fontSize: 12, fontFamily: Fonts.family.SFProDisplay }}>
                                        {obj.quantity}
                                    </Text>
                                    <TouchableOpacity hitSlop={hitSlop}
                                        onPress={() => { onAddQty(obj) }}
                                        style={{ borderColor: Colors.primary[1], width: 20, height: 20, justifyContent: 'center', alignItems: 'center', borderWidth: 1, borderRadius: 4, }}>
                                        <Icon name="add" color={Colors.primary[1]} />
                                    </TouchableOpacity>
                                    <TouchableOpacity hitSlop={hitSlop}
                                        onPress={() => { onRemoveUnit(obj) }}
                                        style={{ marginLeft: 4, width: 20, height: 20, justifyContent: 'center', alignItems: 'center' }}>
                                        <Icon name="close" />
                                    </TouchableOpacity>
                                </Row>
                            </Row>
                        </View>
                    )}
                    <TouchableOpacity
                        hitSlop={hitSlop}
                        onPress={() => onDelete()}
                    >
                        <Text style={styles.txtDelete}>Xóa</Text>
                    </TouchableOpacity>
                </Stack>
            </Stack>
        </>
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
        paddingHorizontal: 8,
        justifyContent: 'center',
        alignItems: 'center',
        backgroundColor: Colors.background2[2],
        maxWidth: 180,
        flexDirection: 'row',
    }
})