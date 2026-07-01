import Clipboard from '@react-native-clipboard/clipboard';
import { Colors, fontStyles, Images } from "app-assets";
import { useStores } from "app-store";
import { ContactModel, CustomerModel, ProductOrderModel } from "core-model";
import { AccountingAPI, OPTION_BACKDEPOSIT, ORDER_PAY_TYPE } from "core-server";
import { useCoreStores } from 'core-store';
import { observer } from "mobx-react";
import moment from "moment";
import { Stack, Toast } from "native-base";
import * as React from 'react';
import { Image, LayoutAnimation, ScrollView, Text, TouchableOpacity, View } from "react-native";
import Icon from 'react-native-vector-icons/Ionicons';
import { ItemInComePayment } from '../../../components/item-list/item-income-payment';
import styles from "./styles/select-payment-step";
interface IProps {
    data: ProductOrderModel[];
    contact: ContactModel;
    navigation: any;
    customer: CustomerModel;
}
export const ConfirmSelectPaymentMethodStep = observer(({ data, contact, customer, navigation }: IProps) => {
    const { orderStore } = useStores();
    const { cacheStore } = useCoreStores();

    React.useMemo(async () => {
        const res = await AccountingAPI.listIncomePlan({ order_id: orderStore?.orderResponse.id })
        if (res.Status) {
            let dataNew = res.Data.data.sort((a, b) => { return moment(a.payment_duedate).valueOf() - moment(b.payment_duedate).valueOf() })
            orderStore!.bills = dataNew;
        }

    }, [orderStore?.orderResponse?.id])

    React.useEffect(() => {
        if (cacheStore.listPaymentMethods.length > 0) {
            orderStore.payment_method_id = cacheStore.listPaymentMethods[0].id;
            orderStore.paymentMethod = cacheStore.listPaymentMethods[0].name;
            if (cacheStore.listPaymentMethods[0].money_accounts.length > 0) {
                orderStore.money_account_id = cacheStore.listPaymentMethods[0].money_accounts[0].id
            }
        }
    }, [])

    const onSelectPaymentMethod = (item) => {
        LayoutAnimation.easeInEaseOut();
        if (orderStore.payment_method_id !== item.id) {
            orderStore.money_account_id = undefined
            if (item.money_accounts.length > 0) {
                orderStore.money_account_id = item.money_accounts[0].id;
            }
        }
        orderStore.payment_method_id = item.id;
        orderStore.paymentMethod = item.name;

    }

    let hideSelectPayment = false;
    if (orderStore.option_payment === ORDER_PAY_TYPE.NO_PAY) {
        hideSelectPayment = true;
    }
    if (orderStore.option_payment === ORDER_PAY_TYPE.MULTIPLE) {
        let listCheckShow = orderStore.option_deposit?.data_deposit.filter(x => moment(x.day).format('DDMMYYYY') === moment().format('DDMMYYYY'))
        if (orderStore.option_deposit?.is_deposit
            && moment(orderStore.option_deposit?.deposit_money_option.day).format('DDMMYYYY') !== moment().format('DDMMYYYY')
            && listCheckShow?.length === 0
        ) {
            hideSelectPayment = true;
        }
        if (!orderStore.option_deposit?.is_deposit && listCheckShow?.length === 0) {
            hideSelectPayment = true;
        }
    }
    if (orderStore.option_payment === ORDER_PAY_TYPE.PAYOFF) {
        let listCheckWithDeposit = orderStore.option_deposit?.data_deposit.filter(x => moment(x.day).format('DDMMYYYY') === moment(orderStore.option_deposit?.deposit_money_option.day).format('DDMMYYYY'))
        if (orderStore.option_deposit?.is_deposit && listCheckWithDeposit && listCheckWithDeposit?.length === 0 && moment(orderStore.option_deposit?.deposit_money_option.day).format('DDMMYYYY') !== moment().format('DDMMYYYY')) {
            hideSelectPayment = true;
        }
    }
    let listCheckShow = orderStore.option_deposit?.data_deposit.filter(x => moment(x.day).format('DDMMYYYY') === moment().format('DDMMYYYY'))
    if (listCheckShow?.length === 0) {
        hideSelectPayment = true;
    }


    const copyToClipboard = (money) => {
        let stringCopy = `STK: ${money.number}\n Chủ tài khoản: ${money.owner} \n Ngân hàng: ${money.bank_name}`
        Clipboard.setString(stringCopy);
        Toast.show({ title: "Copy thành công", placement: "top", backgroundColor: Colors.primary[1], duration: 3000 })
    };


    return (
        <View style={styles.container}>
            {orderStore.option_payment !== ORDER_PAY_TYPE.NO_PAY &&
                <>
                    <Stack paddingX={3} flexDirection="row" marginBottom={3} justifyContent={"space-between"}>
                        <Stack>
                            <Text style={styles.txtSubTitle}>Đơn hàng: <Text style={styles.txtMenu}>#{orderStore.orderResponse?.code}</Text></Text>
                            <Text style={styles.txtSuccess}>Đặt hàng thành công!</Text>
                        </Stack>
                        <TouchableOpacity onPress={() => navigation.navigate('OrderDetailProducts', { data, contact, customer })}>
                            <Text style={styles.txtSuccess}>Chi tiết</Text>
                        </TouchableOpacity>
                    </Stack>
                </>
            }

            <ScrollView contentContainerStyle={{ paddingBottom: 200 }} showsVerticalScrollIndicator={false}>

                {orderStore.option_payment === ORDER_PAY_TYPE.NO_PAY ?
                    <Text style={[styles.txtTitle, { marginHorizontal: 12, marginBottom: 12 }]}>Đơn hàng chưa thanh toán</Text>
                    :
                    <Stack>
                        <Stack paddingX={3} paddingY={2} borderBottomWidth={1} borderTopWidth={1} borderColor={Colors.neutral[3]}>
                            <Text style={fontStyles.title}>Các phiếu thanh toán</Text>
                        </Stack>
                        {orderStore.bills && orderStore.bills.map((item, index) =>
                            <ItemInComePayment item={item} key={index} />
                        )}
                    </Stack>
                }
                {orderStore.option_deposit?.is_deposit && orderStore.option_deposit.back_deposit.type === OPTION_BACKDEPOSIT.END &&
                    <Stack paddingX={3} marginTop={2}>
                        <Text style={fontStyles.subItalicOrange}>Tiền cọc sẽ được hoàn trả theo kế hoạch</Text>
                    </Stack>
                }

                {orderStore.option_deposit?.is_deposit && orderStore.option_deposit.back_deposit.type === OPTION_BACKDEPOSIT.DAY &&
                    <Stack paddingX={3} marginTop={2}>
                        <Text style={fontStyles.subItalicOrange}>Tiền đặt cọc của khách hàng sẽ được hoàn trả vào thời gian đã ấn định là ngày {moment(orderStore.option_deposit.back_deposit.day).format('DD/MM/YYYY')}</Text>
                    </Stack>
                }


                {!orderStore.hideSelectPayment &&
                    <Stack padding={3} space={2}>
                        <Stack space={1}>
                            <Text style={styles.txtTitle}>Phương thức thanh toán:</Text>

                            <Text style={fontStyles.subItalic}>(Chọn một trong các phương thức thanh toán ở bên dưới để thanh toán các phiếu thu ở trên)</Text>
                        </Stack>
                        {cacheStore.listPaymentMethods.map((item, index) =>
                            <View key={index}>
                                <TouchableOpacity style={styles.btnSelect} onPress={() => { onSelectPaymentMethod(item) }}>
                                    <Icon name={orderStore.payment_method_id === item.id ? 'radio-button-on-outline' : "ellipse-outline"} size={14}
                                        color={Colors.neutral[2]}
                                        style={{ marginRight: 8 }} />
                                    <Text style={styles.txtSub}>{item.name}</Text>
                                </TouchableOpacity>
                                {orderStore.payment_method_id === item.id && item.money_accounts && item.money_accounts.length > 0 &&
                                    <Stack space={3} marginTop={3}>
                                        {item.money_accounts.map((money, j) =>
                                            <TouchableOpacity key={j}
                                                onPress={() => {
                                                    LayoutAnimation.easeInEaseOut();
                                                    orderStore.money_account_id = money.id;
                                                }}
                                                style={[styles.btnMenu, { backgroundColor: money.id === orderStore.money_account_id ? Colors.primary[2] : "#fff" }]}>
                                                <Stack flexDirection={"row"} alignItems="center">
                                                    <Image style={styles.img}
                                                        source={money?.bank_logo ? { uri: money?.bank_logo } : Images.iconBank} />
                                                    <Stack marginLeft={3} space={1.5} width={"3/5"}>
                                                        <Text style={fontStyles.title}>{money.owner}</Text>
                                                        <Stack >
                                                            <Text style={fontStyles.subBase}>{money.number} - {money.bank_name}</Text>
                                                            <Text style={fontStyles.sub}>{money.account_type.text}</Text>
                                                        </Stack>
                                                    </Stack>
                                                </Stack>
                                                <TouchableOpacity onPress={() => copyToClipboard(money)}>
                                                    <Icon name="copy-outline" size={18} color={Colors.neutral[2]} />
                                                </TouchableOpacity>
                                            </TouchableOpacity>
                                        )}
                                    </Stack>
                                }
                            </View>
                        )}
                    </Stack>
                }
            </ScrollView>
        </View >
    );
})
