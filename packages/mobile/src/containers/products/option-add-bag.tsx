import { Colors, Fonts, fontStyles } from "app-assets";
import { DV_WIDTH, currencyFormat } from "app-common";
import { useStores } from "app-store";
import { CURRENCY_MONEY, hitSlop } from "core-assets";
import { CreateOrderProductData, ProductOrderModel } from "core-model";
import { ProductDetailUseCase } from "core-modules";
import { ICountingUnit, IProduct } from "core-server";
import { observer } from "mobx-react";
import { Stack } from "native-base";
import * as React from 'react';
import { Image, ScrollView, StyleSheet, Text, TouchableOpacity, View } from "react-native";
import ReactNativeModal from "react-native-modal";
import Icon from "react-native-vector-icons/Ionicons";
import { ImageView } from "../../components/common/ImageView";

interface IProps {
    isVisible?: boolean;
    onClose: () => void;
    detail: IProduct;
    onAddToBag: (item) => void;
    priceTarget?: number;
    onBuyNow: (item) => void;
}
export const OptionAddBagContainer = observer(({ detail, onClose, isVisible, onAddToBag, onBuyNow, priceTarget }: IProps) => {
    let [productDetail, setProduct] = React.useState<IProduct>();
    const [quantity, setQuantity] = React.useState<number>(1);
    const [priceConfig, setPriceConfig] = React.useState<(number | undefined)[]>([]);
    const [unit, setUnit] = React.useState<ICountingUnit>();
    const { uiStore } = useStores();
    // const [priceConfig, setPriceConfig] = React.useState<IProductPriceConfig>(new IProductPriceConfig());
    let priceTargetOption = priceTarget || 0;

    React.useMemo(async () => {
        const uc = new ProductDetailUseCase(detail.id);
        uiStore.showLoading()
        let res = await uc.process();
        uiStore.hideLoading();
        if (res) {
            let configurable_attribute: (number | undefined)[] = [];
            if (res?.configurable_attributes && res?.configurable_attributes.length > 0) {
                for (let index = 0; index < res?.configurable_attributes.length; index++) {
                    configurable_attribute.push(undefined);
                }
            }
            setPriceConfig(configurable_attribute);
            setProduct(res);
        }

    }, [detail])

    // const onSelectType = (type) => {
    //     let itemChild = { ...productDetail?.price_settings?.find(x => x.counting_unit_id === type && x.customer_group_id === priceTargetOption) }
    //     let sku = productDetail?.sku;
    //     if (productDetail?.children && productDetail?.children.length > 0) {
    //         let result = productDetail?.children?.find(x => JSON.stringify(x.options) === JSON.stringify(priceConfig?.configurable_attribute))
    //         itemChild = { ...result?.price_settings?.find(x => x.counting_unit_id === type && x.customer_group_id === priceTargetOption) }
    //         sku = result?.sku || detail.sku
    //     }

    //     if (itemChild) {
    //         setPriceConfig({
    //             ...priceConfig,
    //             ...itemChild,
    //             sku,
    //             qty: priceConfig?.qty || 1,
    //         })
    //     }
    // }

    // const onChangeConfigAttribute = (index, value) => {
    //     if (priceConfig?.configurable_attribute) {
    //         let configurable_attributeTemp = priceConfig.configurable_attribute;
    //         configurable_attributeTemp[index] = value;

    //         let result = productDetail?.children?.find(x => JSON.stringify(x.options) === JSON.stringify(priceConfig?.configurable_attribute))
    //         let itemChild = { ...result?.price_settings?.find(x => x.counting_unit_id === priceConfig.counting_unit_id && x.customer_group_id === priceTargetOption) }

    //         setPriceConfig({
    //             ...priceConfig,
    //             ...itemChild,
    //             sku: result?.sku || detail?.sku,
    //             configurable_attribute: configurable_attributeTemp,
    //         })
    //     }
    // }

    // const onAddBag = () => {
    //     let newProduct = JSON.parse(JSON.stringify(productDetail));
    //     tronLog('priceConfig', priceConfig)
    //     setProduct(undefined)
    //     setTimeout(() => {
    //         onAddToBag(priceConfig, newProduct)
    //     }, 200)
    // }

    // const onBuy = () => {
    //     let newProduct = JSON.parse(JSON.stringify(productDetail));
    //     setProduct(undefined)
    //     setTimeout(() => {
    //         onBuyNow(priceConfig, newProduct)
    //     }, 200)
    // }

    const onSelectConfig = (index, value) => {
        if (priceConfig) {
            let configurable_attributeTemp = priceConfig;
            configurable_attributeTemp[index] = value;
            setPriceConfig([...configurable_attributeTemp]);
        }
    }

    const onBuyNow1 = () => {
        try {
            if (!unit || !productDetail) {
                return;
            }
            let newData = new CreateOrderProductData();
            // Object.assign(data!, newData);
            if (productDetail?.configurable_attributes && productDetail.configurable_attributes.length > 0) {
                let itemChild = productDetail.children?.find(x => JSON.stringify(x.options) === JSON.stringify(priceConfig))
                if (!itemChild) return;

                let itemPrice = itemChild?.price_settings?.find(x => x.counting_unit_id === unit.id && x.customer_group_id === priceTarget);
                if (!itemPrice) {
                    return;
                }
                let product: ProductOrderModel = {
                    product: productDetail,
                    config: {
                        customer_group_id: itemPrice.customer_group_id,
                        quantity: [{
                            counting_unit_id: itemPrice.counting_unit_id,
                            counting_unit_name: itemPrice.counting_unit_name,
                            quantity: quantity,
                            price: itemPrice.price,
                        }],
                        taxes: itemChild?.taxes || [] as any,
                        discount: 0,
                        image_ids: productDetail.image_ids || [],
                        configurable_attribute: priceConfig as number[],
                        sku: itemChild?.sku || productDetail.sku,
                        barcode: productDetail.barcode,
                        child_id: itemChild.id,
                    }
                }
                onBuyNow(product)
            } else {
                let itemPrice = productDetail.price_settings?.find(x => x.counting_unit_id === unit.id && x.customer_group_id === priceTarget);
                if (!itemPrice) {
                    // Toast(t('product_not_setting_price'), "error");
                    return;
                }
                let product: ProductOrderModel = {
                    product: productDetail,
                    config: {
                        customer_group_id: itemPrice.customer_group_id,
                        quantity: [{
                            counting_unit_id: itemPrice.counting_unit_id,
                            counting_unit_name: itemPrice.counting_unit_name,
                            quantity: quantity,
                            price: itemPrice.price,
                        }],
                        image_ids: productDetail.image_ids || [],
                        taxes: productDetail?.taxes || [] as any,
                        discount: 0,
                        configurable_attribute: priceConfig as number[],
                        sku: productDetail.sku,
                        barcode: productDetail.barcode,
                        child_id: productDetail.id,
                    }
                }
                onBuyNow(product)
            }
        } catch (e) {
            console.error('e', e)
        }
    }

    const onAddToCart = async () => {
        try {
            if (!unit || !productDetail) return;
            if (productDetail?.configurable_attributes && productDetail.configurable_attributes.length > 0) {
                let itemChild = productDetail?.children?.find(x => JSON.stringify(x.options) === JSON.stringify(priceConfig))
                if (!itemChild) return;
                let itemPrice = itemChild?.price_settings?.find(x => x.counting_unit_id === unit.id && x.customer_group_id === priceTarget);
                if (!itemPrice) {
                    // Toast(t('product_not_setting_price'), "error");
                    return;
                }
                let product: ProductOrderModel = {
                    product: productDetail,
                    config: {
                        customer_group_id: itemPrice.customer_group_id,
                        quantity: [{
                            counting_unit_id: itemPrice.counting_unit_id,
                            counting_unit_name: itemPrice.counting_unit_name,
                            quantity: quantity,
                            price: itemPrice.price,
                        }],
                        image_ids: productDetail.image_ids || [],
                        taxes: itemChild?.taxes || [] as any,
                        discount: 0,
                        configurable_attribute: priceConfig as number[],
                        sku: itemChild?.sku || productDetail.sku,
                        barcode: productDetail.barcode,
                        child_id: itemChild.id,
                    }
                }
                onAddToBag(product)
            } else {
                let itemPrice = productDetail.price_settings?.find(x => x.counting_unit_id === unit.id && x.customer_group_id === priceTarget);
                if (!itemPrice) {
                    // Toast(t('product_not_setting_price'), "error");
                    return;
                }
                let product: ProductOrderModel = {
                    product: productDetail,
                    config: {
                        customer_group_id: itemPrice.customer_group_id,
                        quantity: [{
                            counting_unit_id: itemPrice.counting_unit_id,
                            counting_unit_name: itemPrice.counting_unit_name,
                            quantity: quantity,
                            price: itemPrice.price,
                        }],
                        image_ids: productDetail.image_ids || [],
                        taxes: productDetail?.taxes || [] as any,
                        discount: 0,
                        configurable_attribute: priceConfig as number[],
                        sku: productDetail.sku,
                        barcode: productDetail.barcode,
                        child_id: productDetail.id,
                    }
                }
                onAddToBag(product)
            }
        } catch (e) {
            // hideLoading();
        }
    }

    let maxPrice = productDetail?.price_settings && productDetail?.price_settings.length > 0 ? productDetail?.price_settings?.filter(x => x.customer_group_id === priceTarget).reduce(function (prev, curr) {
        return prev.price! > curr.price! ? prev : curr;
    }, { price: 0 }) : {
        price: 0,
    };
    let minPrice = productDetail?.price_settings && productDetail?.price_settings.length > 0 ? productDetail?.price_settings?.filter(x => x.customer_group_id === priceTarget).reduce(function (prev, curr) {
        return prev.price! < curr.price! ? prev : curr;
    }, { price: 0 }) : {
        price: 0,
    };

    let real_price;
    if (unit) {
        if (productDetail?.children && productDetail?.children?.length > 0) {
            let itemChild = productDetail?.children?.find(x => JSON.stringify(x.options) === JSON.stringify(priceConfig))
            let itemPrice = itemChild?.price_settings?.find(x => x.counting_unit_id === unit.id && x.customer_group_id === priceTarget)
            real_price = itemPrice;
        } else {

        }
    }

    return (
        <ReactNativeModal isVisible={isVisible && !!productDetail}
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
                    {productDetail?.image_ids && productDetail.image_ids?.length > 0 ?
                        <ImageView id={productDetail.image_ids[0]} style={styles.imgAdd} />
                        :
                        <Image style={styles.imgAdd}
                            source={{ uri: productDetail?.cover }} />
                    }
                    <Stack flex={1} marginLeft={3} justifyContent="space-between">
                        <Text style={fontStyles.title}>{productDetail?.name}</Text>
                        <Stack>
                            <Text style={fontStyles.sub}>SKU: {productDetail?.sku}</Text>
                            {real_price ?
                                <Text style={fontStyles.txtPrice}>{currencyFormat(real_price.price)} {CURRENCY_MONEY.VND}</Text>
                                :
                                <>
                                    {productDetail?.price_settings && productDetail?.price_settings.filter(x => x.customer_group_id === priceTarget).length > 1 ?
                                        <Text style={fontStyles.txtPrice}>{currencyFormat(minPrice.price)} {CURRENCY_MONEY.VND} - {currencyFormat(maxPrice.price)} {CURRENCY_MONEY.VND}</Text>
                                        :
                                        <Text style={fontStyles.txtPrice}>{currencyFormat(maxPrice.price)} {CURRENCY_MONEY.VND}</Text>
                                    }
                                </>
                            }
                        </Stack>
                    </Stack>
                </Stack>
                <ScrollView contentContainerStyle={{ paddingBottom: 70 }} style={{ marginTop: 12, height: 200 }} showsVerticalScrollIndicator={false}>
                    {productDetail?.configurable_attributes?.map((item, index) =>
                        <Stack key={index}>
                            <Text style={fontStyles.subBase}>{item.name}</Text>
                            <View style={{ flexDirection: 'row', flexWrap: 'wrap', marginTop: 4 }}>
                                {item.values?.map((obj, j) =>
                                    <TouchableOpacity key={j}
                                        onPress={() => {
                                            onSelectConfig(index, j)
                                        }}
                                        style={{
                                            backgroundColor: priceConfig && priceConfig[index] === j ? Colors.primary[2] : '#fff',
                                            borderColor: priceConfig && priceConfig[index] === j ? Colors.primary[1] : 'gray',
                                            minWidth: 70, justifyContent: 'center', alignItems: 'center', borderWidth: 1, paddingHorizontal: 8,
                                            paddingVertical: 4,
                                            borderRadius: 4,
                                            marginRight: 12,
                                            marginBottom: 12,
                                        }}>
                                        <Text style={{
                                            color: priceConfig && priceConfig[index] === j ? Colors.primary[1] : 'black',
                                        }}>{obj}</Text>
                                    </TouchableOpacity>
                                )}
                            </View>
                        </Stack>
                    )}
                    <Text style={fontStyles.subBase}>Đơn vị tính</Text>
                    <View style={{ flexDirection: 'row', flexWrap: 'wrap', marginTop: 4 }}>
                        {productDetail?.counting_units?.map((item, index) =>
                            <TouchableOpacity key={index}
                                onPress={() => setUnit(item)}
                                style={{
                                    backgroundColor: unit?.id === item.id ? Colors.primary[2] : '#fff',
                                    borderColor: unit?.id === item.id ? Colors.primary[1] : 'gray',
                                    minWidth: 70, justifyContent: 'center', alignItems: 'center', borderWidth: 1, paddingHorizontal: 8,
                                    paddingVertical: 4,
                                    borderRadius: 4,
                                    marginRight: 12,
                                    marginBottom: 12,
                                }}>
                                <Text style={{
                                    color: unit?.id === item.id ? Colors.primary[1] : 'black',
                                }}>{item.name}</Text>
                            </TouchableOpacity>
                        )}

                    </View>

                    <View style={{ flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', marginTop: 20, }}>
                        <Text>Số lượng</Text>
                        <View style={{ borderWidth: 1, width: 90, borderRadius: 4, flexDirection: 'row', }}>
                            <TouchableOpacity hitSlop={hitSlop}
                                disabled={quantity === 1}
                                onPress={() => setQuantity(quantity - 1)}
                                style={{ width: 25, justifyContent: 'center', alignItems: 'center', borderRightWidth: 1, }}>
                                <Icon name="remove" />
                            </TouchableOpacity>
                            <Text style={{ width: 40, textAlign: 'center', paddingVertical: 3, fontFamily: Fonts.family.SFProDisplay, fontSize: 12, }}>
                                {quantity}
                            </Text>
                            <TouchableOpacity hitSlop={hitSlop}
                                onPress={() => setQuantity(quantity + 1)}
                                style={{ width: 25, justifyContent: 'center', alignItems: 'center', borderLeftWidth: 1 }}>
                                <Icon name="add" />
                            </TouchableOpacity>
                        </View>
                    </View>
                </ScrollView>
                <Stack style={styles.viewBottom}>
                    <TouchableOpacity
                        onPress={onAddToCart}
                        style={styles.btnAddBag}>
                        <Text style={{ color: Colors.primary[1], fontSize: 16, fontFamily: Fonts.family.SFProDisplay }}>Thêm vào giỏ hàng</Text>
                    </TouchableOpacity>
                    <TouchableOpacity
                        style={styles.btnBuyNow}
                        onPress={onBuyNow1}
                    >
                        <Text style={{ color: '#fff', fontSize: 16 }}>Mua ngay</Text>
                    </TouchableOpacity>

                </Stack>
            </View>
        </ReactNativeModal >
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
        justifyContent: 'space-between',
        alignItems: 'center',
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
        width: (DV_WIDTH - 24) / 2 - 12,
        borderWidth: 1,
        borderColor: Colors.primary[1],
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