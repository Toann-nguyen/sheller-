import { Colors, fontStyles } from "app-assets";
import { currencyFormat } from "app-common";
import { CURRENCY_MONEY, hitSlop } from "core-assets";
import { ContactModel, CreateOrderProductData, CustomerModel, ProductOrderModel } from "core-model";
import { CartInContactUseCase, CartInCustomerUseCase } from "core-modules";
import { ICart, IItemCart, IProduct, IProductPriceConfig, ProductAPI } from "core-server";
import { useCoreStores } from "core-store";
import { observer } from "mobx-react";
import { Stack } from "native-base";
import * as React from 'react';
import { DeviceEventEmitter, RefreshControl, ScrollView, Text, TouchableOpacity, View } from "react-native";
import Icon from "react-native-vector-icons/Ionicons";
import { ItemProductInBag } from "../../components/item-list/item-product-in-bag";
import styles from "./styles/list-favouries-in-bag";
interface IProps {
    navigation: any;
    infoContact?: ContactModel;
    customer?: CustomerModel;
}
export const ListProductInBag = observer(({ navigation, infoContact, customer }: IProps) => {
    const [loading, setLoading] = React.useState<boolean>(false)
    const [data, setData] = React.useState<ICart>()
    const [, forceUpdate] = React.useReducer(x => x + 1, 0);
    const { userStore } = useCoreStores();
    const [dataSelect, setDataSelect] = React.useState<IItemCart[]>([])
    React.useEffect(() => {
        let eventRefresh = DeviceEventEmitter.addListener("refreshCart", getCart)
        return () => {
            eventRefresh.remove()
        }
    }, [])

    React.useEffect(() => {

        if (infoContact?.id) {
            if (userStore.users_price_settings && userStore.users_price_settings.has(infoContact.id)) {
                userStore.users_price_settings.get(infoContact.id)
            }
        }
        if (customer?.id) {
            if (userStore.users_price_settings && userStore.users_price_settings.has(customer?.id)) {
                userStore.users_price_settings.get(customer?.id);
            }
        }

    }, [infoContact, userStore.users_price_settings, customer])

    const getCart = async () => {
        setLoading(true);
        if (infoContact) {
            let uc = new CartInContactUseCase(infoContact?.id!);
            let res = await uc.process();
            if (res.Status && res.Data.data.length > 0) {
                let dataTemp = res.Data.data[0];
                let productIds = dataTemp.items.map(x => x.product_id);
                const resProducts = await ProductAPI.listProduct({ id: productIds.join(','), include: "children" })
                let products: IProduct[] = [];
                if (resProducts.Data.data) {
                    products = resProducts.Data.data;
                }
                dataTemp.items.map((item) => {
                    item.product = products.find(x => x.id === item.product_id);
                })
                setData(dataTemp)
            }
        }
        if (customer) {
            let uc = new CartInCustomerUseCase(customer?.id!);
            let res = await uc.process();
            if (res.Status && res.Data.data.length > 0) {
                let dataTemp = res.Data.data[0];
                let productIds = dataTemp.items.map(x => x.product_id);
                const resProducts = await ProductAPI.listProduct({ id: productIds.join(','), include: "children" })
                let products: IProduct[] = [];
                if (resProducts.Data.data) {
                    products = resProducts.Data.data;
                }
                dataTemp.items.map((item) => {
                    item.product = products.find(x => x.id === item.product_id);
                })
                setData(dataTemp)
            }
        }
        setLoading(false);
    }

    React.useEffect(() => {
        if (customer || infoContact)
            getCart();
    }, [customer, infoContact]);

    const onChecked = (item: IItemCart) => {
        let res = dataSelect.find(x => x.id === item.id);
        if (res) {
            setDataSelect(dataSelect.filter(x => x.id !== item.id));
        } else {
            setDataSelect([...dataSelect, item]);
        }
    }

    const onSelectAll = () => {
        if (data?.items.length === dataSelect.length) {
            setDataSelect([]);
        } else {
            setDataSelect(data!.items);
        }
    }
    let total_price = 0;
    dataSelect.forEach((item) => {
        item?.qty?.forEach((obj) => {
            total_price += Number(obj.quantity) * Number(obj.price)
        })
    })

    const onCreateOrder = () => {
        let newData = new CreateOrderProductData();
        let products = dataSelect.map((item) => {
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
        navigation.navigate('ConfirmOrderNewScreen', {
            data: newData, contact: infoContact, customer: customer
        })
    }

    return (
        <View style={styles.container}>
            <ScrollView contentContainerStyle={{ paddingBottom: 150 }} showsVerticalScrollIndicator={false}
                refreshControl={<RefreshControl
                    refreshing={loading}
                    onRefresh={() => getCart()}
                />}
            >
                {(!data || data?.items?.length === 0) &&
                    <View>
                        <Text style={{ textAlign: 'center', marginTop: 30, color: Colors.text.Gray }}>Không có sản phẩm nào trong giỏ hàng</Text>
                    </View>
                }
                {data && data.items.map((item, index) =>
                    <ItemProductInBag key={index}
                        onSelect={() => onChecked(JSON.parse(JSON.stringify(item)))}
                        isChecked={!!dataSelect.find(x => x.id === item.id)}
                        item={item} cartId={data.id!}
                        dataProduct={data.items}
                        forceUpdate={forceUpdate}
                    />
                )}
            </ScrollView>
            <View style={{ position: 'absolute', backgroundColor: '#fff', bottom: 0, width: '100%', paddingHorizontal: 12, borderTopWidth: 1, borderColor: Colors.border.Gray, paddingBottom: 12, }}>
                {/* <View style={styles.viewPromo}>
                    <Text style={styles.txtPromo}>
                        Khuyến mãi của ORes
                    </Text>
                    <TouchableOpacity onPress={() => navigation.navigate('PromoScreen')}
                        style={{ flexDirection: 'row', alignItems: 'center' }}>
                        <Text style={styles.txtPromo2}>
                            Chọn hoặc nhập mã
                        </Text>
                        <Icon name="chevron-forward-outline" size={20} style={styles.iconPromo} />
                    </TouchableOpacity>
                </View> */}
                <View style={{ flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between', paddingVertical: 12 }}>
                    <TouchableOpacity hitSlop={hitSlop}
                        style={styles.btnSelectAll}
                        disabled={(!data || data?.items.length === 0)}
                        onPress={onSelectAll}
                    >
                        <Icon name={!(dataSelect.length > 0 && dataSelect.length === data?.items.length) ? 'square-outline' : "checkbox"} size={20} color={(dataSelect.length > 0 && dataSelect.length === data?.items.length) ? Colors.primary[1] : Colors.neutral[1]} style={{ marginRight: 8 }} />
                        <Text style={fontStyles.subBlack}>Tất cả</Text>
                    </TouchableOpacity>
                    <Stack style={{ flexDirection: 'row' }}>
                        <View style={{ alignItems: 'flex-end', }}>
                            <Text style={fontStyles.subBlack}>Tổng tiền</Text>
                            <Text style={styles.txtPrice}>{currencyFormat(total_price)} {CURRENCY_MONEY.VND}</Text>
                        </View>
                        <TouchableOpacity disabled={dataSelect.length === 0}
                            onPress={() => { onCreateOrder() }}
                            style={{
                                marginLeft: 12,
                                backgroundColor: dataSelect.length === 0 ? Colors.background.Disable : Colors.primary[1],
                                height: 40,
                                alignItems: 'center',
                                justifyContent: 'center',
                                paddingHorizontal: 12,
                                borderRadius: 4,
                            }}>
                            <Text style={styles.txtBtnBuy}>Thanh toán</Text>
                        </TouchableOpacity>
                    </Stack>
                </View>
            </View>

        </View>
    );
})