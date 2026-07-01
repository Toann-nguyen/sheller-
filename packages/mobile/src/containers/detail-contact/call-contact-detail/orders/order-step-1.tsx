import { Colors } from "app-assets";
import { BuilderPrice, currencyFormat } from "app-common";
import { Hr } from "app-component";
import { CreateOrderProvider } from "core-modules";
import { ISaleOrderItem } from "core-server";
import { cacheService } from "core-service";
import { observer } from 'mobx-react';
import { Input, Radio, Stack } from "native-base";
import * as React from 'react';
import { StyleSheet, Text, TouchableOpacity, View } from "react-native";
import ReactNativeModal from "react-native-modal";
import Icon from "react-native-vector-icons/Ionicons";
import { ProductSelection } from "../../../list-contact/product-selection";
import { ProductOrders } from "./product-orders";

interface IProps {
    provider: CreateOrderProvider;
}
export const OrderStep1 = observer(({ provider }: IProps) => {
    const [openProduct, setOpenSelectProduct] = React.useState<boolean>(false);
    const [, forceUpdate] = React.useReducer(x => x + 1, 0);
    const onAddProduct = () => {
        setOpenSelectProduct(true);
    }

    const onSelectProduct = (item) => {
        let orderItem = new ISaleOrderItem();
        orderItem.product = item;
        orderItem.product_id = item.id;
        orderItem.name = item.name;
        orderItem.sku = item.sku;
        orderItem.qty_ordered = 1;
        orderItem.counting_unit_id = item.counting_units.length > 0 && item.counting_units[0].id;
        orderItem.counting_unit_name = item.counting_units.length > 0 && item.counting_units[0].name;
        orderItem.price = BuilderPrice(item.price_settings, provider.typeCustomer, item.counting_unit_id)
        orderItem.real_price = orderItem.price
        provider.sale_order_items = [...provider.sale_order_items, orderItem]
    }

    const onAddQuanlity = (item) => {
        item.qty_ordered = (item.qty_ordered || 0) + 1;
        forceUpdate()
    }

    const onRemoveQuanlity = (item) => {
        item.qty_ordered = (item.qty_ordered || 0) - 1
        forceUpdate()
    }

    const onRemoveProduct = (item) => {
        provider.sale_order_items = provider.sale_order_items.filter(x => x.product_id !== item.product_id)
    }

    const total_price = provider.sale_order_items.map(x => (Number(x.real_price) * Number(x.qty_ordered))).reduce((partialSum, a) => partialSum + a, 0);

    React.useEffect(() => {
        if (total_price - Number(provider?.order?.discount_amount || 0) < 0) {
            provider!.order!.discount_amount = 0;
            forceUpdate();
        }
    }, [total_price])
    return (
        <View>
            <Stack paddingY={2}>
                <Text style={{ marginBottom: 8 }}>Đối tượng khách hàng</Text>
                <Radio.Group defaultValue="0" name="select_type_customer" onChange={(value) => {
                    provider.typeCustomer = Number(value)
                    forceUpdate()
                }}>
                    <Stack flexDirection={'row'} flexWrap="wrap" space={2}>
                        {cacheService.listCustomerTypes.map((item, index) =>
                            <Radio size={'sm'} style={{ marginRight: 4 }} value={String(item.id)}>
                                <Text style={{ marginRight: 8, marginBottom: 8 }}>{item.name}</Text>
                            </Radio>
                        )}
                    </Stack>
                </Radio.Group>
            </Stack>
            <Hr />
            {provider.sale_order_items.map((item, index) =>
                <ProductOrders item={item}
                    onAdd={() => onAddQuanlity(item)}
                    onRemove={() => onRemoveQuanlity(item)}
                    onRemoveItem={() => onRemoveProduct(item)}
                    typeCustomer={provider.typeCustomer}
                    forceUpdate={forceUpdate}
                />
            )}
            <Hr />
            <TouchableOpacity onPress={onAddProduct}
                style={{ flexDirection: 'row', alignItems: 'center', marginVertical: 8 }}>
                <Icon name="add" size={20} color={Colors.text.Blue} />
                <Text style={{ color: Colors.text.Blue }}>Thêm sản phẩm</Text>
            </TouchableOpacity>
            <Hr />
            {provider.sale_order_items.length > 0 &&
                <Stack space={2} paddingY={4}>
                    <Stack direction={'row'} alignItems="center" justifyContent={"space-between"}>
                        <Text>Tổng tiền ({provider.sale_order_items.length} sản phẩm)</Text>
                        <Text>{currencyFormat(total_price)} VND</Text>
                    </Stack>
                    <Stack direction={'row'} alignItems="center" justifyContent={"space-between"}>
                        <Text>Chương trình khuyến mại:</Text>
                        <Input w={150} keyboardType="number-pad" />
                    </Stack>
                    <Stack direction={'row'} alignItems="center" justifyContent={"space-between"}>
                        <Text>Mã khuyến mại:</Text>
                        <Input w={150} keyboardType="number-pad" />
                    </Stack>
                    <Stack direction={'row'} alignItems="center" justifyContent={"space-between"}>
                        <Text>Giảm giá trực tiếp:</Text>
                        <Input w={150} keyboardType="number-pad" textAlign={'right'}
                            value={provider?.order?.discount_amount?.toString()}
                            onChangeText={(value) => {
                                if (isNaN(Number(value))) {
                                    provider!.order!.discount_amount = 0;
                                    forceUpdate()
                                    return;
                                }
                                if (Number(value) < Number(total_price))
                                    provider!.order!.discount_amount = Number(value)
                                else
                                    provider!.order!.discount_amount = Number(total_price);
                                forceUpdate()
                            }}>

                        </Input>
                    </Stack>
                    <Stack direction={'row'} alignItems="center" justifyContent={"space-between"}>
                        <Text style={{ fontSize: 18 }}>Tổng giá trị đơn:</Text>
                        <Text style={{ fontSize: 18, color: Colors.text.Base }}>{currencyFormat(total_price - Number(provider?.order?.discount_amount || 0))} VND</Text>
                    </Stack>
                </Stack>
            }
            <Hr />
            <ReactNativeModal
                animationIn="slideInRight"
                animationOut="slideOutRight"
                style={{ padding: 0, margin: 0 }}
                isVisible={openProduct}
                onBackdropPress={() => setOpenSelectProduct(false)}
                onBackButtonPress={() => setOpenSelectProduct(false)}>
                <ProductSelection onClose={() => setOpenSelectProduct(false)} dataSelect={provider?.sale_order_items.map(x => x.product)} onCallBack={onSelectProduct} />
            </ReactNativeModal>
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