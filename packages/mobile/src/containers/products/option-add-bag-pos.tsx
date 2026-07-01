import { Colors, Fonts, fontStyles } from "app-assets";
import { currencyFormat, DV_WIDTH } from "app-common";
import { useStores } from "app-store";
import { CURRENCY_MONEY, hitSlop } from "core-assets";
import { ListProductProvider } from "core-modules";
import { IProduct, IProductPriceConfig } from "core-server";
import { observer } from "mobx-react";
import { Stack } from "native-base";
import * as React from 'react';
import { Image, ScrollView, StyleSheet, Text, TouchableOpacity, View } from "react-native";
import ReactNativeModal from "react-native-modal";
import Icon from "react-native-vector-icons/Ionicons";

interface IProps {
    isVisible?: boolean;
    onClose: () => void;
    detail: IProduct;
    onAddToBag: (value, product) => void;
    priceTarget?: number;
}
export const OptionAddBagPOSContainer = observer(({ detail, onClose, isVisible, onAddToBag, priceTarget }: IProps) => {
    let [product, setProduct] = React.useState<IProduct>();
    const { uiStore } = useStores();
    const [priceConfig, setPriceConfig] = React.useState<IProductPriceConfig>(new IProductPriceConfig());
    let priceTargetOption = priceTarget || 0;

    React.useMemo(async () => {
        let p = new ListProductProvider();
        uiStore.showLoading()
        const res = await p.fetchDetail(detail.id);
        uiStore.hideLoading();
        if (res) {
            let configurable_attribute: number[] = [];
            if (res?.configurable_attributes.length > 0) {
                for (let index = 0; index < res?.configurable_attributes.length; index++) {
                    configurable_attribute.push(0);
                }
            }
            let result = res?.children?.find(x => JSON.stringify(x.options) === JSON.stringify(configurable_attribute))
            setPriceConfig({
                ...res?.price_settings?.find(x => x.customer_group_id === priceTargetOption),
                qty: 1,
                configurable_attribute,
                taxes: res?.taxes,
                sku: result?.sku
            })
            setProduct(res);
        }

    }, [detail])

    const onSelectType = (type) => {
        let itemChild = { ...product?.price_settings?.find(x => x.counting_unit_id === type && x.customer_group_id === priceTargetOption) }
        let sku = product?.sku;
        if (product?.children && product?.children.length > 0) {
            let result = product?.children?.find(x => JSON.stringify(x.options) === JSON.stringify(priceConfig?.configurable_attribute))
            itemChild = { ...result?.price_settings?.find(x => x.counting_unit_id === type && x.customer_group_id === priceTargetOption) }
            sku = result?.sku;
        }

        if (itemChild) {
            setPriceConfig({
                ...priceConfig,
                ...itemChild,
                sku,
                qty: priceConfig?.qty || 1,
            })
        }
    }

    const onChangeConfigAttribute = (index, value) => {
        if (priceConfig?.configurable_attribute) {
            let configurable_attributeTemp = priceConfig.configurable_attribute;
            configurable_attributeTemp[index] = value;

            let result = product?.children?.find(x => JSON.stringify(x.options) === JSON.stringify(priceConfig?.configurable_attribute))
            let itemChild = { ...result?.price_settings?.find(x => x.counting_unit_id === priceConfig.counting_unit_id && x.customer_group_id === priceTargetOption) }

            setPriceConfig({
                ...priceConfig,
                ...itemChild,
                sku: result?.sku,
                configurable_attribute: configurable_attributeTemp,
            })
        }
    }

    const onAdd = () => {
        setPriceConfig({ ...priceConfig, qty: priceConfig!.qty + 1 })
    }

    const onRemove = () => {
        setPriceConfig({ ...priceConfig, qty: priceConfig!.qty - 1 })
    }

    const onAddBag = () => {
        let newProduct = JSON.parse(JSON.stringify(product));
        setProduct(undefined)
        setTimeout(() => {
            onAddToBag(priceConfig, newProduct)
        }, 200)
    }

    return (
        <ReactNativeModal isVisible={isVisible && !!product}
            onBackdropPress={() => {
                setProduct(undefined)
                setTimeout(() => {
                    onClose()
                }, 200)

            }}
            animationOut="slideOutDown"
            animationIn="slideInUp"
            backdropOpacity={0.4}
            useNativeDriver
            style={{ justifyContent: 'flex-end', alignItems: 'flex-end', margin: 0, padding: 0 }}>
            <View style={{ maxHeight: 600, minHeight: 400, width: '100%', backgroundColor: '#fff', padding: 12, }}>
                <Stack flex={1} style={styles.viewInfo}>
                    <Image source={{ uri: product?.cover }} style={styles.imgAdd} />
                    <Stack flex={1} marginLeft={3} justifyContent="space-between">
                        <Text style={fontStyles.title}>{product?.name}</Text>
                        <Stack>
                            <Text style={fontStyles.sub}>SKU: {product?.sku}</Text>
                            <Text style={fontStyles.txtPrice}>
                                {currencyFormat(priceConfig?.price)} {CURRENCY_MONEY.VND}
                            </Text>
                        </Stack>
                    </Stack>
                </Stack>
                <ScrollView contentContainerStyle={{ paddingBottom: 70 }} style={{ marginTop: 12, height: 200 }} showsVerticalScrollIndicator={false}>
                    {product?.configurable_attributes?.map((item, index) =>
                        <Stack key={index}>
                            <Text style={fontStyles.subBase}>{item.name}</Text>
                            <View style={{ flexDirection: 'row', flexWrap: 'wrap', marginTop: 4 }}>
                                {item.values.map((obj, j) =>
                                    <TouchableOpacity key={j}
                                        onPress={() => {
                                            onChangeConfigAttribute(index, j)
                                        }}
                                        style={{
                                            backgroundColor: priceConfig?.configurable_attribute && priceConfig?.configurable_attribute[index] === j ? Colors.primary[2] : '#fff',
                                            borderColor: priceConfig?.configurable_attribute && priceConfig?.configurable_attribute[index] === j ? Colors.primary[1] : 'gray',
                                            minWidth: 70, justifyContent: 'center', alignItems: 'center', borderWidth: 1, paddingHorizontal: 8,
                                            paddingVertical: 4,
                                            borderRadius: 4,
                                            marginRight: 12,
                                            marginBottom: 12,
                                        }}>
                                        <Text style={{
                                            color: priceConfig?.configurable_attribute && priceConfig?.configurable_attribute[index] === j ? Colors.primary[1] : 'black',
                                        }}>{obj}</Text>
                                    </TouchableOpacity>
                                )}
                            </View>
                        </Stack>
                    )}
                    <Text style={fontStyles.subBase}>Đơn vị tính</Text>
                    <View style={{ flexDirection: 'row', flexWrap: 'wrap', marginTop: 4 }}>
                        {product?.counting_units?.map((item, index) =>
                            <TouchableOpacity key={index}
                                onPress={() => onSelectType(item.id)}
                                style={{
                                    backgroundColor: priceConfig?.counting_unit_id === item.id ? Colors.primary[2] : '#fff',
                                    borderColor: priceConfig?.counting_unit_id === item.id ? Colors.primary[1] : 'gray',
                                    minWidth: 70, justifyContent: 'center', alignItems: 'center', borderWidth: 1, paddingHorizontal: 8,
                                    paddingVertical: 4,
                                    borderRadius: 4,
                                    marginRight: 12,
                                    marginBottom: 12,
                                }}>
                                <Text style={{
                                    color: priceConfig?.counting_unit_id === item.id ? Colors.primary[1] : 'black',
                                }}>{item.name}</Text>
                            </TouchableOpacity>
                        )}

                    </View>

                    <View style={{ flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', marginTop: 20, }}>
                        <Text>Số lượng</Text>
                        <View style={{ borderWidth: 1, width: 90, borderRadius: 4, flexDirection: 'row', }}>
                            <TouchableOpacity hitSlop={hitSlop}
                                disabled={priceConfig?.qty === 1}
                                onPress={onRemove}
                                style={{ width: 25, justifyContent: 'center', alignItems: 'center', borderRightWidth: 1, }}>
                                <Icon name="remove" />
                            </TouchableOpacity>
                            <Text style={{ width: 40, textAlign: 'center', paddingVertical: 3, fontFamily: Fonts.family.SFProDisplay, fontSize: 12, }}>
                                {priceConfig?.qty}
                            </Text>
                            <TouchableOpacity hitSlop={hitSlop}
                                onPress={onAdd}
                                style={{ width: 25, justifyContent: 'center', alignItems: 'center', borderLeftWidth: 1 }}>
                                <Icon name="add" />
                            </TouchableOpacity>
                        </View>
                    </View>
                </ScrollView>
                <Stack style={styles.viewBottom}>
                    <TouchableOpacity
                        onPress={onAddBag}
                        style={styles.btnAddBag}>
                        <Text style={fontStyles.txtWhite}>Thêm vào đơn</Text>
                    </TouchableOpacity>
                </Stack>
            </View>
        </ReactNativeModal>
    );
})

const styles = StyleSheet.create({
    container: {
        paddingHorizontal: 12,
        marginBottom: 10,
        // paddingVertical: 8,
        flexDirection: 'row',
        justifyContent: 'space-between',
        alignItems: 'center',
    },
    viewInfo: {
        flexDirection: 'row',
    },
    txtTitle: {
        fontFamily: Fonts.family.SFProDisplay,
        fontWeight: '600',
    },
    txtSKU: {
        fontFamily: Fonts.family.SFProDisplay,
        color: Colors.neutral[2],
        fontSize: 12,
    },
    txtPrice: {
        fontFamily: Fonts.family.SFProDisplay,
        color: Colors.semantic[1],
        fontWeight: '500',
        marginTop: 4
    },
    imgAdd: {
        height: 84,
        width: 84
    },
    viewBottom: {
        position: 'absolute',
        bottom: 0,
        right: 0,
        left: 0,
        flexDirection: 'row',
        padding: 12,
        backgroundColor: '#fff',
        borderTopColor: Colors.border.Gray,
        borderTopWidth: 1,
        paddingBottom: 20,
    },
    btnAddBag: {
        width: '100%',
        backgroundColor: Colors.primary[1],
        height: 40,
        alignItems: 'center',
        justifyContent: 'center',
        borderRadius: 4,
    },
    btnBuyNow: {
        width: (DV_WIDTH - 24) / 2 - 12,
        backgroundColor: Colors.primary[1],
        height: 40,
        alignItems: 'center',
        justifyContent: 'center',
        borderRadius: 4,
    }
})