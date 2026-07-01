import { Colors } from "app-assets";
import { BuilderPrice } from "app-common";
import { Hr } from "app-component";
import { ContactModel } from "core-model";
import { CreateOrderProvider } from "core-modules";
import { ISaleOrderItem, ORDER_PAY_TYPE, ORDER_REFUND_TYPE, ProductAPI } from "core-server";
import { useCoreStores } from "core-store";
import { observer } from 'mobx-react';
import moment from "moment";
import { Stack, Toast } from "native-base";
import * as React from 'react';
import { Alert, ScrollView, StyleSheet, Text, TouchableOpacity, View } from "react-native";
import ProgressCircle from 'react-native-progress-circle';
import { OrderStep1 } from "./orders/order-step-1";
import { OrderStep2 } from "./orders/order-step-2";
import { OrderStep3 } from "./orders/order-step-3";

interface IProps {
    detail?: ContactModel;
    navigation: any;
}
export const CreateOrderContainer = observer(({ detail, navigation }: IProps) => {
    const [, forceUpdate] = React.useReducer(x => x + 1, 0);
    const { cacheStore } = useCoreStores()
    const [provider] = React.useState<CreateOrderProvider>(new CreateOrderProvider())

    React.useMemo(async () => {
        if (detail)
            provider.detail = detail;
        const res = await ProductAPI.listProduct({ sku: detail?.interested_products.join(',') })
        res.Data.data.map((item) => {
            onSelectProduct(item)
        })
        if (cacheStore.listPaymentMethods.length > 0) {
            provider.order.payment_method_id = cacheStore.listPaymentMethods[0].id
            provider.order.payment_method = cacheStore.listPaymentMethods[0].name
            if (cacheStore.listPaymentMethods[0].money_accounts.length > 0)
                provider.order.money_account_id = cacheStore.listPaymentMethods[0].money_accounts[0].id
        }
        provider.order.pay_type = ORDER_PAY_TYPE.NO_PAY
    }, [detail, provider])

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

    const total_price = provider.sale_order_items.map(x => (Number(x.real_price) * Number(x.qty_ordered))).reduce((partialSum, a) => partialSum + a, 0);

    React.useEffect(() => {
        if (total_price - Number(provider?.order?.discount_amount || 0) < 0) {
            provider!.order!.discount_amount = 0;
            forceUpdate();
        }
    }, [total_price])

    const onValidateStep1 = () => {
        let checkProduct = provider.sale_order_items.filter(x => x.real_price === 0);
        if (checkProduct && checkProduct.length > 0) {
            Alert.alert('Thông báo', 'Vui lòng nhập giá cho sản phẩm')
            return false;
        }

        return true;
    }

    const onValidateStep2 = () => {
        if (!provider.order.shipping_to_name) {
            Alert.alert('Thông báo', 'Vui lòng nhập tên người nhận hàng')
            return false;
        }
        if (!provider.order.shipping_to_phone_number) {
            Alert.alert('Thông báo', 'Vui lòng nhập số điện thoại người nhận hàng')
            return false;
        }
        if (!provider.order.shipping_to_email) {
            Alert.alert('Thông báo', 'Vui lòng nhập email người nhận hàng')
            return false;
        }
        if (!provider.order.shipping_to_address) {
            Alert.alert('Thông báo', 'Vui lòng nhập địa chỉ người nhận hàng')
            return false;
        }
        return true;
    }

    const onValidateStep3 = () => {
        if (provider.order_deposit.refund_type === ORDER_REFUND_TYPE.REFUND_DEPOSITS) {
            let priceInDeposit = provider.order.deposit_meta_data?.filter(x => x.price === 0);
            if (priceInDeposit && priceInDeposit.length > 0) {
                Alert.alert('Thông báo', 'Vui lòng nhập số tiền phải thanh toán cho các lần thanh toán')
                return false;
            }
            let remainMoneyInDeposit = provider.order.deposit_meta_data?.filter(x => x.remainMoney !== 0);
            if (remainMoneyInDeposit && remainMoneyInDeposit.length > 0) {
                Alert.alert('Thông báo', 'Bạn vẫn còn nợ tiền cho các lần thanh toán')
                return false;
            }
            if (!provider.order.money_account_id) {
                Alert.alert('Thông báo', 'Vui lòng chọn tài khoản thanh toán cho hình thức thanh toán hiện tại')
                return false;
            }
        }
        if (provider.order_deposit.refund_type === ORDER_REFUND_TYPE.REFUND_DEPOSITS_WHEN_PAY_OFF) {
            const amount_item = provider.order.deposit_meta_data?.map(x => Number(x.price)).reduce((partialSum, a) => partialSum + a, 0);
            if (amount_item! < (provider.order.grand_total! - provider.order.discount_amount! - Number(provider.order_deposit.amount || 0))) {
                Alert.alert('Thông báo', 'Vui lòng nhập đủ số tiền cho các lần thanh toán')
                return false;
            }
        }
        return true;
    }

    const onNextStep = () => {
        if (provider.step === 1) {
            if (!onValidateStep1()) return;
        }
        if (provider.step === 2) {
            if (!onValidateStep2()) return;
        }
        if (provider.step === 3) {
            if (!onValidateStep3()) return;
        }
        let res = provider.onNextStep()
        if (res) {
            if (provider.step === 3) {
                Toast.show({ title: "Tạo đơn hàng thành công", placement: "top", backgroundColor: Colors.primary[1], duration: 3000 })
                navigation.goBack()
            }
        }
    }

    return (
        <View style={styles.container}>

            <ScrollView contentContainerStyle={{ padding: 16, paddingBottom: 250 }}>
                <Text style={{ marginBottom: 8 }}>Mã đơn hàng: {moment().format('YYYYMMDD')}XXXX ({provider.sale_order_items.length} sản phẩm)</Text>
                <Hr />
                <View style={{ paddingVertical: 8, flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between' }}>
                    <ProgressCircle
                        percent={provider.step / 3 * 100}
                        radius={40}
                        borderWidth={8}
                        color={Colors.background.Base}
                        shadowColor={Colors.border.Gray}
                        bgColor="#fff"
                    >
                        <Text style={{ fontSize: 18 }}>{provider.step}/3</Text>
                    </ProgressCircle>
                    <Text style={{ fontSize: 30 }}></Text>
                    {provider.step === 1 &&
                        <View>
                            <Text style={{ fontSize: 18 }}>Chọn sản phẩm cho đơn hàng</Text>
                            <Text style={{ fontSize: 10, color: Colors.text.Gray }}>Tiếp theo: Thanh toán đơn hàng</Text>
                        </View>
                    }
                    {provider.step === 2 &&
                        <View>
                            <Text style={{ fontSize: 18 }}>Thông tin Vận chuyển </Text>
                            <Text style={{ fontSize: 10, color: Colors.text.Gray }}>Tiếp theo: Thanh toán đơn hàng</Text>
                        </View>
                    }
                    {provider.step === 3 &&
                        <View>
                            <Text style={{ fontSize: 18 }}>Thanh toán đơn hàng </Text>
                            <Text style={{ fontSize: 10, color: Colors.text.Gray }}>Hoàn thành</Text>
                        </View>
                    }

                </View>
                <Hr />
                {provider.step === 1 &&
                    <OrderStep1 provider={provider} />
                }
                {provider.step === 2 &&
                    <OrderStep2 provider={provider} />
                }
                {provider.step === 3 &&
                    <OrderStep3 provider={provider} />
                }
            </ScrollView>
            <View style={{
                justifyContent: 'space-between', position: 'absolute', bottom: 140, flexDirection: 'row',
                width: '100%', height: 70, left: 0, right: 0, backgroundColor: '#fff', alignItems: 'center',
                // padding: 16,
                paddingBottom: 24,
                paddingHorizontal: 16,
                borderTopWidth: 1,
                borderTopColor: Colors.border.Gray
            }}>
                <View>
                    {provider.step !== 1 &&
                        <TouchableOpacity
                            onPress={() => provider.onPrev()}
                            disabled={provider.sale_order_items.length === 0}
                            style={{ paddingVertical: 8, paddingHorizontal: 16, borderRadius: 8, backgroundColor: Colors.text.Base }}>
                            <Text style={{ color: Colors.text.white }}>Quay lại</Text>
                        </TouchableOpacity>
                    }
                </View>
                <Stack space={4} direction={'row'}>
                    <TouchableOpacity onPress={() => navigation.goBack()}
                        style={{ borderWidth: 1, paddingVertical: 8, paddingHorizontal: 16, borderRadius: 8 }}>
                        <Text>Hủy bỏ</Text>
                    </TouchableOpacity>
                    <TouchableOpacity
                        onPress={onNextStep}
                        disabled={provider.sale_order_items.length === 0}
                        style={{ paddingVertical: 8, paddingHorizontal: 16, borderRadius: 8, backgroundColor: Colors.text.Base }}>
                        <Text style={{ color: Colors.text.white }}>
                            {provider.step === 3 ? "Hoàn thành" : "Đi tiếp"}
                        </Text>
                    </TouchableOpacity>
                </Stack>
            </View>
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