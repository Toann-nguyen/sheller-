import { NavigationContext } from "@react-navigation/native";
import { Colors, fontStyles } from "app-assets";
import { tronLog } from "app-common";
import { useStores } from "app-store";
import { hitSlop } from "core-assets";
import { CreateOrderProductData, ProductOrderModel } from "core-model";
import { ContactAPI, CustomerAPI, IProductPriceConfig, ProductAPI } from "core-server";
import { observer } from "mobx-react";
import moment from "moment";
import { Stack } from "native-base";
import * as React from 'react';
import { Text, TouchableOpacity, View } from "react-native";
import Icon from "react-native-vector-icons/Ionicons";
import { IconBase } from "../common";

interface IProps {
    item: any;
    isAll?: boolean;
    close: () => void;
    index?: number;
    onRemoveBag?: () => void;
}
export const ItemBag = observer(({ onRemoveBag, index, close, isAll, item }: IProps) => {
    const navigation = React.useContext(NavigationContext);
    const { uiStore } = useStores();
    // const getDataFromLocal = async () => {
    //     let res = await bagRealmInstance.getDataWithContactId(isAll ? null : (item?.lead_id || item?.customer_id));
    //     if (res && res.length > 0) {
    //         setData(res)
    //         const total = res.map(x => Number(x.config.qty)).reduce((partialSum, a) => partialSum + a, 0);
    //         if (total && total > 0)
    //             setTotal(total)
    //     }
    // }

    // React.useMemo(async () => {
    //     const realm = await bagRealmInstance.OpenRealm();
    //     let realListener = realm.addListener('change', async () => {
    //         await getDataFromLocal();
    //     });
    //     return () => {
    //         realListener.remove();
    //     }
    // }, [])

    // React.useMemo(async () => {
    //     await getDataFromLocal()
    // }, [])

    const onNaviBag = async () => {
        close();
        if (item.lead_id) {
            let res = await ContactAPI.detailContact(item.lead_id);
            if (res.Status)
                navigation?.navigate('BagInContactScreen', { infoContact: res.Data.data, })
        } else {
            let res = await CustomerAPI.detailCustomer(item.customer_id);
            if (res.Status)
                navigation?.navigate("BagInContactScreen", { customer: res.Data.data })
        }
    }

    const onPayment = async () => {
        close();
        uiStore.showLoading();
        tronLog('item', item)
        let productIds = item.items.map(x => x.product_id);
        const resProducts = await ProductAPI.listProduct({ id: productIds.join(','), include: "children" })

        item.items.map((item) => {
            item.product = resProducts.Data.data.find(x => x.id === item.product_id);
        })
        let newData = new CreateOrderProductData();
        let products = item.items.map((item) => {
            let childProduct = item.product?.children?.find(x => x.id === item.child_id);
            let config: IProductPriceConfig = new IProductPriceConfig();
            config.image_ids = item.image_ids || [];
            config.customer_group_id = item?.customer_group_id;
            config.quantity = item.qty;
            config.configurable_attribute = item?.super_attributes;
            config.sku = childProduct?.sku;
            config.barcode = item.barcode;
            config.child_id = item?.child_id;
            let obj: ProductOrderModel = {
                id: item.id,
                product: item.product,
                config: config
            }
            return obj;
        })
        newData.products = products;


        if (item.lead_id) {
            let res = await ContactAPI.detailContact(item.lead_id);
            if (res.Status) {
                navigation?.navigate('ConfirmOrderNewScreen', {
                    data: newData, contact: res.Data.data
                })
            }
        } else {
            let res = await CustomerAPI.detailCustomer(item.customer_id);
            if (res.Status)
                navigation?.navigate("ConfirmOrderNewScreen", { data: newData, contact: res.Data.data })
        }
        uiStore.hideLoading();
    }

    const onAllBag = () => {
        close();
        navigation?.navigate('BagsScreen')
    }
    if (isAll) {
        return (
            <TouchableOpacity onPress={onAllBag}>
                <Stack flexDirection={"row"} marginBottom={1} justifyContent="space-between" backgroundColor={Colors.background2[4]} alignItems="center" height={50} px={3}>
                    <Stack flexDirection={"row"} alignItems="center">
                        <View style={{ justifyContent: 'center', alignItems: 'center' }}>
                            <IconBase name="cart-outline" size={24} color={Colors.neutral[1]} />
                            {String(item?.items_qty) !== "0" && item?.items_qty &&
                                <View style={{ position: 'absolute', width: 20, height: 20, borderRadius: 10, backgroundColor: 'red', right: -8, top: -8, justifyContent: 'center', alignItems: 'center' }}>
                                    <Text style={[fontStyles.txtWhite, { fontSize: 10 }]}>{item?.items_qty}</Text>
                                </View>
                            }
                        </View>
                        <View style={{ marginLeft: 12 }}>
                            <Text style={fontStyles.title}>Giỏ chung</Text>
                        </View>
                    </Stack>
                    <Stack flexDirection={"row"} alignItems="center">
                        <TouchableOpacity
                            onPress={onAllBag}
                            style={{ marginLeft: 8, backgroundColor: item.items_qty > 0 ? Colors.primary[1] : Colors.neutral[3], paddingHorizontal: 4, paddingVertical: 2, borderRadius: 4 }}>
                            <Text style={item.items_qty > 0 ? fontStyles.txtWhiteSub : fontStyles.sub}>Thanh toán</Text>
                        </TouchableOpacity>
                        <View style={{ width: 30, alignItems: 'flex-end' }} />
                    </Stack>
                </Stack>
            </TouchableOpacity>
        );
    } else {
        return (
            <TouchableOpacity onPress={onNaviBag}>
                <Stack flexDirection={"row"} marginBottom={1} justifyContent="space-between" alignItems="center" height={50} px={3}>
                    <Stack flexDirection={"row"} alignItems="center">
                        <Stack justifyContent={"center"} alignItems="center">
                            <View style={{ justifyContent: 'center', alignItems: 'center' }}>
                                <IconBase name="cart-outline" size={24} color={Colors.neutral[1]} />
                                {String(item?.items_qty) !== "0" &&
                                    <View style={{ position: 'absolute', width: 20, height: 20, borderRadius: 10, backgroundColor: 'red', right: -8, top: -8, justifyContent: 'center', alignItems: 'center' }}>
                                        <Text style={[fontStyles.txtWhite, { fontSize: 10 }]}>{item?.items_qty}</Text>
                                    </View>
                                }
                            </View>
                            <Text style={fontStyles.subBlack}>#{("0000" + (index! + 1)).substring(("0000" + (index! + 1)).length - 3, ("0000" + (index! + 1)).length)}</Text>
                        </Stack>
                        <View style={{ marginLeft: 12 }}>
                            <Text style={fontStyles.title}>{item.name}</Text>
                            <Text style={fontStyles.sub}>{moment(item.insertDate).format('HH:mm DD/MM/YYYY')}</Text>
                        </View>
                    </Stack>
                    <Stack flexDirection={"row"} alignItems="center">
                        <TouchableOpacity
                            onPress={onPayment}
                            disabled={!(item.items_qty > 0)}
                            style={{ marginLeft: 8, backgroundColor: item.items_qty > 0 ? Colors.primary[1] : Colors.neutral[3], paddingHorizontal: 4, paddingVertical: 2, borderRadius: 4 }}>
                            <Text style={item.items_qty > 0 ? fontStyles.txtWhiteSub : fontStyles.sub}>Thanh toán</Text>
                        </TouchableOpacity>
                        <TouchableOpacity
                            onPress={onRemoveBag}
                            hitSlop={hitSlop} style={{ width: 30, alignItems: 'flex-end' }}>
                            <Icon name="trash" color={Colors.neutral[5]} size={16} />
                        </TouchableOpacity>
                    </Stack>
                </Stack>
            </TouchableOpacity>
        );
    }
})

