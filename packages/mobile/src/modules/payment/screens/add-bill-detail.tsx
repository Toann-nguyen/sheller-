

import { Colors, fontStyles } from "app-assets";
import { currencyFormat } from "app-common";
import { ButtonBase, Default, Hr, IconBase } from "app-component";
import { useStores } from "app-store";
import { CURRENCY_MONEY, hitSlop } from "core-assets";
import { CreateBillWithOrderNoPayProvider } from "core-modules";
import { contactRealm, customerRealm } from "core-realm";
import { OrderAPI, ORDER_PAY_TYPE } from "core-server";
import { observer } from "mobx-react";
import { ScrollView, Stack, Toast } from "native-base";
import * as React from 'react';
import { DeviceEventEmitter, LayoutAnimation, Text, TouchableOpacity, View } from "react-native";
import Icon from 'react-native-vector-icons/Ionicons';
import { CaculatorPaymentDeposit } from "../../../containers/confirm-order/payment-order/caculator-payment-deposit";
import { CaculatorPaymentOneDeposit } from "../../../containers/confirm-order/payment-order/caculator-payment-one-deposit";
import styles from "./styles/add-bill-detail";

const dataPaymentType = [
    {
        type: ORDER_PAY_TYPE.PAYOFF,
        name: 'Thanh toán một kỳ',
    },
    {
        type: ORDER_PAY_TYPE.MULTIPLE,
        name: 'Thanh toán nhiều kỳ',
    },
]
interface IProps {
    navigation: any;
    route: any;
}
export const AddBillDetailScreen = observer(({ navigation, route }: IProps) => {
    const [provider] = React.useState<CreateBillWithOrderNoPayProvider>(new CreateBillWithOrderNoPayProvider())

    const id = route.params?.id;
    const contactInstance = contactRealm.getInstance();
    const customerInstance = customerRealm.getInstance();
    const [orderDetail, setOrderDetail] = React.useState<any>();
    const { uiStore } = useStores();
    const getData = async () => {
        uiStore.showLoading();
        let res = await OrderAPI.detailOrders(id);
        uiStore.hideLoading();
        if (res.Status) {
            setOrderDetail(res.Data.data)
            provider.orderDetail = res.Data.data;
            provider.products = res.Data.data.sales_order_items;
        }
    }

    React.useMemo(async () => {

        if (orderDetail && orderDetail.customer_id) {

            let customer = await customerInstance.getCustomer(orderDetail.customer_id)
            if (!customer) return;
            provider.customer = customer;
            provider.initCustomer(customer.id);
        } else if (orderDetail && orderDetail.lead_id) {
            let contact = await contactInstance.getContact(orderDetail.lead_id)
            provider.contact = contact;
            provider.init(contact.id);
        }
    }, [orderDetail])

    React.useMemo(async () => {
        await getData();
    }, [id])


    const onSelectOptionPayment = (item: ORDER_PAY_TYPE) => {
        LayoutAnimation.easeInEaseOut();
        provider.option_deposit!.data_deposit = [];
        provider.option_payment = item;
    }

    const onSubmit = async () => {
        await uiStore.showLoading();
        let res = await provider.onSubmit();
        await uiStore.hideLoading();
        if (res) {
            DeviceEventEmitter.emit('refreshDetailOrder');
            navigation.goBack();
            Toast.show({ title: "Tạo phiếu thu thành công", placement: "top", backgroundColor: Colors.primary[1], duration: 3000 })
        }
    }

    return (
        <View style={styles.container}>
            <Default title="Thêm phiếu thu chi tiết" leftButton />
            <ScrollView contentContainerStyle={{ paddingBottom: 200 }} showsVerticalScrollIndicator={false}>
                <Stack space={2} paddingX={3}>
                    <Stack flexDirection={"row"} >
                        <Icon name="person" color={Colors.primary[1]} size={16} style={{ marginRight: 4 }} />
                        <Text style={fontStyles.titleLarge}>Thông tin khách hàng</Text>
                    </Stack>
                    <Stack>
                        <Text style={fontStyles.title}>{orderDetail?.buyer_name}</Text>
                    </Stack>
                </Stack>
                <Stack padding={3} space={2}>
                    <Stack flexDirection={"row"} alignItems="center">
                        <IconBase name="location" size={16} color={Colors.primary[1]} />
                        <Text style={[fontStyles.titleLarge, { marginLeft: 4 }]}>Địa chỉ giao hàng</Text>
                    </Stack>
                    <View>
                        {orderDetail?.shipping_address &&
                            <Stack flexDirection={"row"} justifyContent="space-between" alignItems={"center"}>
                                <Stack>
                                    <Text style={fontStyles.title}>{orderDetail.shipping_address?.name} | {orderDetail.shipping_address?.phone_number}</Text>
                                    <Text style={fontStyles.txtNeutral2}>{orderDetail.shipping_address?.address}, {orderDetail.shipping_address?.ward}, {orderDetail.shipping_address?.district}, {orderDetail.shipping_address?.province}</Text>
                                </Stack>
                            </Stack>
                        }
                    </View>
                </Stack>
                {/* <TouchableOpacity style={styles.header} onPress={() => navigation.navigate('OrderDetailProducts', { data: orderDetail?.sales_order_items })}>
                    <Stack flexDirection={"row"} alignItems="center">
                        <IconBase name="product" size={16} color={Colors.primary[1]} />
                        <Text style={[fontStyles.titleLarge, { marginLeft: 8 }]}>Sản phẩm ({orderDetail?.sales_order_items.length})</Text>
                    </Stack>
                    <Icon name="md-chevron-forward" size={18} />
                </TouchableOpacity> */}
                <Stack padding={3} space={2}>
                    <Text style={fontStyles.titleLarge}>Chi tiết thanh toán</Text>
                    <Stack flexDirection={"row"} justifyContent="space-between" alignItems={"center"}>
                        <Text style={fontStyles.txtNeutral2}>Tiền sản phẩm</Text>
                        <Text style={fontStyles.txtNormal}>{currencyFormat(orderDetail?.grand_total)} {CURRENCY_MONEY.VND}</Text>
                    </Stack>
                    <Stack flexDirection={"row"} justifyContent="space-between" alignItems={"center"}>
                        <Text style={fontStyles.txtNeutral2}>Thuế & phí</Text>
                        <Text style={fontStyles.txtNormal}>{currencyFormat(orderDetail?.tax_total)} {CURRENCY_MONEY.VND}</Text>
                    </Stack>
                    {/* <Stack flexDirection={"row"} justifyContent="space-between" alignItems={"center"}>
                        <Text style={styles.txtSubPrice}>Khuyến mãi</Text>
                        <Text style={styles.txtSubPrice}>{currencyFormat(100000)} {CURRENCY_MONEY.VND}</Text>
                    </Stack> */}
                    <Stack flexDirection={"row"} justifyContent="space-between" alignItems={"center"}>
                        <Text style={fontStyles.txtNeutral2}>Chiết khấu</Text>
                        <Text style={fontStyles.txtNormal}>{currencyFormat(orderDetail?.discount_amount)} {CURRENCY_MONEY.VND}</Text>
                    </Stack>
                    <Stack flexDirection={"row"} justifyContent="space-between" alignItems={"center"}>
                        <Text style={fontStyles.txtNeutral2}>Phí vận chuyển</Text>
                        <Text style={fontStyles.txtNormal}>{currencyFormat(0)} {CURRENCY_MONEY.VND}</Text>
                    </Stack>
                    <Hr />
                    <Stack flexDirection={"row"} justifyContent="space-between" alignItems={"center"}>
                        <Text style={fontStyles.titleLarge}>Tổng</Text>
                        <Text style={fontStyles.txtPriceXL}>{currencyFormat(orderDetail?.value_total)} {CURRENCY_MONEY.VND}</Text>
                    </Stack>
                </Stack>
                <Hr />
                <Stack>
                    <TouchableOpacity onPress={() => navigation.navigate('OrderExportVATScreen', {})}
                        style={[styles.header, { justifyContent: 'space-between', marginVertical: 4, }]}
                        activeOpacity={1}
                    >
                        <Stack flexDirection={"row"} alignItems={"center"}>
                            <TouchableOpacity
                                hitSlop={hitSlop}
                                onPress={() => {
                                    provider.export_vat = !provider.export_vat
                                    if (provider.export_vat && !provider.tax_address) {
                                        navigation.navigate('OrderExportVATScreen', { infoContact: provider.contact })
                                    }
                                }}>
                                <Icon name={provider.export_vat ? "checkbox" : 'square-outline'} size={18} color={Colors.neutral[2]} />
                            </TouchableOpacity>
                            <Text style={[fontStyles.title, { marginLeft: 8 }]}>Xuất hóa đơn VAT</Text>
                        </Stack>
                        <Icon name="md-chevron-forward" size={18} />
                    </TouchableOpacity>
                    {provider.export_vat && provider.tax_address &&
                        <Stack paddingX={3} paddingY={3} space={0.5} backgroundColor={Colors.primary[2]}>
                            <Text style={fontStyles.title}>{provider.tax_address?.tax_code} - {provider.tax_address?.business_name}</Text>
                            <Text style={fontStyles.txtNormal}>{provider.tax_address?.address}</Text>
                        </Stack>
                    }
                </Stack>
                <Hr />
                <Stack space={2} marginTop={3}>
                    <Stack paddingX={3}>
                        <Text style={fontStyles.titleLarge}>Kỳ thanh toán</Text>
                    </Stack>
                    <Stack space={2}>
                        {dataPaymentType.map((item, index) =>
                            <Stack key={index} space={2}
                                paddingX={3}
                                paddingY={provider.option_payment === item.type ? 3 : 0}
                                backgroundColor={provider.option_payment === item.type ? Colors.background2[2] : "#fff"}
                            >
                                <TouchableOpacity style={styles.btnSelect}
                                    hitSlop={hitSlop}
                                    disabled={provider.option_payment === item.type}
                                    onPress={() => { onSelectOptionPayment(item.type) }}>
                                    <Icon name={provider.option_payment === item.type ? 'radio-button-on-outline' : "ellipse-outline"} size={14}
                                        color={provider.option_payment === item.type ? Colors.primary[1] : Colors.neutral[2]}
                                        style={{ marginRight: 8 }} />
                                    <Text style={provider.option_payment === item.type ? fontStyles.titlePrimary : styles.txtSub}>{item.name} {item.type === ORDER_PAY_TYPE.PAYOFF ? `(${currencyFormat(provider.total_payment_price)} ${CURRENCY_MONEY.VND})` : ""}</Text>
                                </TouchableOpacity>
                                {provider.option_payment === ORDER_PAY_TYPE.MULTIPLE && provider.option_payment === item.type &&
                                    <CaculatorPaymentDeposit total_payment_price={provider.total_payment_price} orderStore={provider} />
                                }
                                {provider.option_payment === ORDER_PAY_TYPE.PAYOFF && provider.option_payment === item.type &&
                                    <CaculatorPaymentOneDeposit total_payment_price={provider.total_payment_price} orderStore={provider} />
                                }
                            </Stack>
                        )}
                    </Stack >
                </Stack>
            </ScrollView>
            <Stack position={'absolute'} left={0} right={0} bottom={0} p={3} paddingBottom={5}>
                <ButtonBase label="Xác nhận" template="PRIMARY" onPress={onSubmit} />
            </Stack>
        </View>
    );
})