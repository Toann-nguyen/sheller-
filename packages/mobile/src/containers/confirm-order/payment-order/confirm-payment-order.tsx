import { Colors, fontStyles } from "app-assets";
import { currencyFormat } from "app-common";
import { CheckBox, Hr, IconBase } from "app-component";
import { useStores } from "app-store";
import { CURRENCY_MONEY, hitSlop } from "core-assets";
import { ContactModel, CustomerModel, ProductOrderModel } from "core-model";
import { ORDER_PAY_TYPE, SHIPPING_FEE_BUYER_PAY_FOR_TYPE } from "core-server";
import { useCoreStores } from 'core-store';
import { observer } from "mobx-react";
import { Stack } from "native-base";
import * as React from 'react';
import { LayoutAnimation, ScrollView, Text, TouchableOpacity, View } from "react-native";
import Icon from 'react-native-vector-icons/Ionicons';
import { CaculatorPaymentDeposit } from "./caculator-payment-deposit";
import { CaculatorPaymentOneDeposit } from "./caculator-payment-one-deposit";
import styles from "./styles/confirm-payment-order";
const dataPaymentType = [
    {
        type: ORDER_PAY_TYPE.PAYOFF,
        name: 'Thanh toán một kỳ',
    },
    {
        type: ORDER_PAY_TYPE.MULTIPLE,
        name: 'Thanh toán nhiều kỳ',
    },
    {
        type: ORDER_PAY_TYPE.NO_PAY,
        name: 'Chưa thanh toán',
    },
]


interface IProps {
    data: ProductOrderModel[];
    contact: ContactModel;
    customer: CustomerModel;
    navigation: any;
}
export const ConfirmPaymentOrderStep = observer(({ data, contact, customer, navigation }: IProps) => {
    const { orderStore } = useStores();
    const { userStore, cacheStore } = useCoreStores();

    let valueType = cacheStore.listCustomerTypes.find(x => x.id === userStore.users_price_settings.get((contact?.id || customer?.id)!))

    const onSelectOptionPayment = (item: ORDER_PAY_TYPE) => {
        LayoutAnimation.easeInEaseOut();
        orderStore.option_deposit!.data_deposit = [];
        orderStore.option_payment = item;
    }

    return (
        <View style={styles.container}>
            <ScrollView contentContainerStyle={{ paddingBottom: 100 }} showsVerticalScrollIndicator={false}>
                <View style={styles.header2}>
                    <Icon name="person" color={Colors.primary[1]} size={16} style={{ marginRight: 8 }} />
                    <Text style={fontStyles.titleLarge}>Thông tin khách hàng</Text>
                </View>
                {customer &&
                    <Stack paddingX={3}>
                        <Text style={fontStyles.title}>{customer.name}</Text>
                    </Stack>
                }
                {contact &&
                    <Stack paddingX={3}>
                        <Text style={fontStyles.title}>{contact.firstname} - {contact.level?.short_name}</Text>
                    </Stack>
                }

                <Stack padding={3} space={2}>
                    <Text style={fontStyles.titleLarge}>Địa chỉ giao hàng</Text>
                    <View>
                        {orderStore.address_shipping &&
                            <Stack flexDirection={"row"} justifyContent="space-between" alignItems={"center"}>
                                <Stack>
                                    <Text style={fontStyles.title}>{orderStore.address_shipping?.name} | {orderStore.address_shipping?.phone_number}</Text>
                                    <Text style={styles.txtAddress}>{orderStore.address_shipping?.address}, {orderStore.address_shipping?.ward}, {orderStore.address_shipping?.district}, {orderStore.address_shipping?.province}</Text>
                                </Stack>
                            </Stack>
                        }
                    </View>
                </Stack>
                <TouchableOpacity style={styles.header} onPress={() => navigation.navigate('OrderDetailProducts', { data, contact, customer })}>
                    <Stack flexDirection={"row"} alignItems="center">
                        <IconBase name="product" size={16} color={Colors.primary[1]} />
                        <Text style={[fontStyles.titleLarge, { marginLeft: 8 }]}>Sản phẩm ({data.length})</Text>
                        {valueType && <>
                            <Text style={{ marginHorizontal: 8 }}>|</Text>
                            <Text style={fontStyles.titleLarge}>{valueType?.name}</Text>
                        </>
                        }
                    </Stack>
                    <Icon name="md-chevron-forward" size={18} />
                </TouchableOpacity>

                {/* <Hr style={{ height: 8, backgroundColor: Colors.background2[1] }} /> */}
                <Stack padding={3} space={2}>
                    <Text style={fontStyles.titleLarge}>Chi tiết thanh toán</Text>
                    <Stack flexDirection={"row"} justifyContent="space-between" alignItems={"center"}>
                        <Text style={styles.txtSubPrice}>Tiền sản phẩm</Text>
                        <Text style={styles.txtPrice}>{currencyFormat(orderStore.total_price)} {CURRENCY_MONEY.VND}</Text>
                    </Stack>
                    <Stack flexDirection={"row"} justifyContent="space-between" alignItems={"center"}>
                        <Text style={styles.txtSubPrice}>Thuế & phí</Text>
                        <Text style={styles.txtPrice}>{currencyFormat(orderStore.totalTax)} {CURRENCY_MONEY.VND}</Text>
                    </Stack>
                    {orderStore?.shipping_fee_buyer_pay_type === SHIPPING_FEE_BUYER_PAY_FOR_TYPE.SELLER &&
                        <Stack flexDirection={"row"} justifyContent="space-between" alignItems={"center"}>
                            <Text style={styles.txtSubPrice}>Phí vận chuyển</Text>
                            <Text style={styles.txtPrice}>{currencyFormat(orderStore.shipping_fee_for_buyer)} {CURRENCY_MONEY.VND}</Text>
                        </Stack>
                    }
                    {/* <Stack flexDirection={"row"} justifyContent="space-between" alignItems={"center"}>
                        <Text style={styles.txtSubPrice}>Khuyến mãi</Text>
                        <Text style={styles.txtSubPrice}>{currencyFormat(100000)} {CURRENCY_MONEY.VND}</Text>
                    </Stack> */}
                    <Stack flexDirection={"row"} justifyContent="space-between" alignItems={"center"}>
                        <Text style={styles.txtSubPrice}>Chiết khấu</Text>
                        <Text style={styles.txtPrice}>{currencyFormat(orderStore.total_discount)} {CURRENCY_MONEY.VND}</Text>
                    </Stack>
                    <Hr />
                    <Stack flexDirection={"row"} justifyContent="space-between" alignItems={"center"}>
                        <Text style={fontStyles.titleLarge}>Tổng</Text>
                        <Text style={fontStyles.txtPriceXL}>{currencyFormat(orderStore.total_payment_price)} {CURRENCY_MONEY.VND}</Text>
                    </Stack>
                </Stack>
                <Hr />
                {orderStore?.shipping_fee_buyer_pay_type === SHIPPING_FEE_BUYER_PAY_FOR_TYPE.SELLER &&
                    <>
                        <Stack p={3}>
                            <CheckBox label={"Tách riêng phiếu thu cho phí vận chuyển"} onPress={() => {
                                orderStore!.shipping_fee_in_separate_bill = !orderStore.shipping_fee_in_separate_bill;
                            }}
                                isChecked={orderStore.shipping_fee_in_separate_bill}
                            />
                        </Stack>
                        <Hr />
                    </>
                }

                <Stack>
                    <TouchableOpacity onPress={() => navigation.navigate('OrderExportVATScreen', { infoContact: contact, customer })}
                        style={[styles.header, { justifyContent: 'space-between', marginVertical: 4, }]}
                        activeOpacity={1}
                    >
                        <Stack flexDirection={"row"} alignItems={"center"}>
                            <TouchableOpacity
                                hitSlop={hitSlop}
                                onPress={() => {
                                    orderStore.export_vat = !orderStore.export_vat
                                    if (orderStore.export_vat && !orderStore.tax_address) {
                                        navigation.navigate('OrderExportVATScreen', { infoContact: contact, customer })
                                    }
                                }}>
                                <Icon name={orderStore.export_vat ? "checkbox" : 'square-outline'} size={18} color={Colors.neutral[2]} />
                            </TouchableOpacity>
                            <Text style={[fontStyles.title, { marginLeft: 8 }]}>Xuất hóa đơn VAT</Text>
                        </Stack>
                        <Icon name="md-chevron-forward" size={18} />
                    </TouchableOpacity>
                    {orderStore.export_vat && orderStore.tax_address &&
                        <Stack paddingX={3} paddingY={3} space={0.5} backgroundColor={Colors.primary[2]}>
                            <Text style={fontStyles.title}>{orderStore.tax_address?.tax_code} - {orderStore.tax_address?.business_name}</Text>
                            <Text style={fontStyles.txtNormal}>{orderStore.tax_address?.address}</Text>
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
                                paddingY={orderStore.option_payment === item.type ? 3 : 0}
                                backgroundColor={orderStore.option_payment === item.type ? Colors.background2[2] : "#fff"}
                            >
                                <TouchableOpacity style={styles.btnSelect}
                                    hitSlop={hitSlop}
                                    disabled={orderStore.option_payment === item.type}
                                    onPress={() => { onSelectOptionPayment(item.type) }}>
                                    <Icon name={orderStore.option_payment === item.type ? 'radio-button-on-outline' : "ellipse-outline"} size={14}
                                        color={orderStore.option_payment === item.type ? Colors.primary[1] : Colors.neutral[2]}
                                        style={{ marginRight: 8 }} />
                                    <Text style={orderStore.option_payment === item.type ? fontStyles.titlePrimary : styles.txtSub}>{item.name} {item.type === ORDER_PAY_TYPE.PAYOFF ? `(${currencyFormat(orderStore?.total_payment_price_plan)} ${CURRENCY_MONEY.VND})` : ""}</Text>
                                </TouchableOpacity>
                                {orderStore.option_payment === ORDER_PAY_TYPE.MULTIPLE && orderStore.option_payment === item.type &&
                                    <CaculatorPaymentDeposit total_payment_price={orderStore.total_payment_price_plan} orderStore={orderStore} />
                                }
                                {orderStore.option_payment === ORDER_PAY_TYPE.PAYOFF && orderStore.option_payment === item.type &&
                                    <CaculatorPaymentOneDeposit total_payment_price={orderStore.total_payment_price_plan} orderStore={orderStore} />
                                }
                            </Stack>
                        )}
                    </Stack >
                </Stack>
            </ScrollView >
        </View >
    );
})