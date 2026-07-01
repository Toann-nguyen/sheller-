import { Colors } from "app-assets";
import { tronLog } from "app-common";
import { Default, Hr } from "app-component";
import { useStores } from "app-store";
import { BillType, CreateOrderProductData, ResponseUseCase } from "core-model";
import { bagRealm } from "core-realm";
import { AccountingAPI, OPTION_BACKDEPOSIT, OPTION_PAYMENT_ONE_DEPOSIT_TYPE, OPTION_TIME_PAYMENT_DEPOSIT, ORDER_PAY_TYPE, SHIPPING_TYPE } from "core-server";
import { cacheService } from "core-service";
import { useCoreStores } from "core-store";
import { observer } from "mobx-react";
import moment from "moment";
import { Toast } from "native-base";
import * as React from 'react';
import { Alert, Keyboard, LayoutAnimation, Text, TouchableOpacity, View } from "react-native";
import { KeyboardAwareScrollView } from "react-native-keyboard-aware-scroll-view";
import Icon from "react-native-vector-icons/Ionicons";
import { ConfirmDeliveryStep } from "../../../containers/confirm-order/delivery-step/confirm-delivery-step";
import { ConfirmPaymentOrderStep } from "../../../containers/confirm-order/payment-order/confirm-payment-order";
import { ConfirmProductsStep } from "../../../containers/confirm-order/products-step/confirm-products-step";
import { ConfirmSelectPaymentMethodStep } from "../../../containers/confirm-order/select-payment-step/select-payment-method-step";
import { OrderStore } from "../../../mobx-store/stores/OrderStore";
import styles from "./styles/confirm-order-new";

const dataMenu = [
    {
        id: 0,
        name: 'Đơn hàng',
    },
    {
        id: 1,
        name: 'Vận chuyển',
    },
    {
        id: 2,
        name: 'Đặt hàng',

    },
    {
        id: 3,
        name: 'Thanh toán',
        not_arrow: true
    },
]


interface IProps {
    navigation: any;
    route: any;
}
export const ConfirmOrderNewScreen = observer(({ navigation, route }: IProps) => {
    const contact = route.params?.contact;
    const customer = route.params?.customer;
    const { orderStore, uiStore } = useStores();
    const { cacheStore } = useCoreStores()
    let data: CreateOrderProductData = route.params?.data;
    const [keyboardStatus, setKeyboardStatus] = React.useState<boolean>(false);

    React.useEffect(() => {
        const showSubscription = Keyboard.addListener("keyboardDidShow", () => {
            LayoutAnimation.easeInEaseOut();
            setKeyboardStatus(true);
        });
        const hideSubscription = Keyboard.addListener("keyboardDidHide", () => {
            LayoutAnimation.easeInEaseOut();
            setKeyboardStatus(false);
        });

        return () => {
            showSubscription.remove();
            hideSubscription.remove();
        };
    }, []);


    React.useMemo(() => {
        if (contact) {
            let newOrderStore = new OrderStore();
            Object.assign(orderStore, newOrderStore)
            orderStore.products = data.products || [];
            orderStore.init(contact.id);
        }
        if (customer) {
            let newOrderStore = new OrderStore();
            Object.assign(orderStore, newOrderStore)
            orderStore.products = data.products || [];
            orderStore.initCustomer(customer.id);
        }
    }, [contact, customer])

    const [menuActive, setMenuActive] = React.useState<number>(0);
    const onNextStep = async (indexActive?: number) => {
        LayoutAnimation.easeInEaseOut()
        let activeStep = indexActive !== undefined ? indexActive : menuActive + 1;
        if (activeStep === 2) {
            if (!isValidateStep2()) {
                return;
            }
        }

        if (activeStep === 3) {
            if (!isValidateStep3()) {
                return;
            }
            let res = await onOrder();
            if (!res) return;
        }

        setMenuActive(activeStep)
    }

    const isValidateStep2 = () => {
        if (!orderStore.shipping_type) {
            Alert.alert("Thông báo", 'Vui lòng chọn thông tin vận chuyển')
            return false
        }
        if (orderStore.shipping_type === SHIPPING_TYPE.AT_STORE && cacheStore.listPOSAddress.length > 0 && orderStore.receive_at_pos_id === undefined) {
            Alert.alert("Thông báo", 'Vui lòng chọn địa chỉ nhận hàng')
            return false
        }
        if (orderStore.shipping_type === SHIPPING_TYPE.BY_VENDOR && cacheService.listShipVendors.length > 0 && orderStore.ship_vendor_id === undefined) {
            Alert.alert("Thông báo", 'Vui lòng đối tác vận chuyển')
            return false
        }
        if (orderStore.shipping_type === SHIPPING_TYPE.BY_VENDOR && !orderStore.address_shipping) {
            Alert.alert("Thông báo", 'Vui lòng chọn địa chỉ giao hàng')
            return false
        }
        if (orderStore.shipping_type === SHIPPING_TYPE.BY_VENDOR && orderStore.people_payment_shipping === undefined) {
            Alert.alert("Thông báo", 'Vui lòng chọn người trả phí vận chuyển')
            return false
        }
        return true;
    }

    const isValidateStep3 = () => {
        if (orderStore.export_vat && !orderStore.tax_address) {
            Alert.alert("Thông báo", 'Vui lòng chọn địa chỉ nhận hóa đơn VAT')
            return false
        }
        if (orderStore.option_payment === undefined) {
            Alert.alert("Thông báo", 'Vui lòng chọn kỳ thanh toán')
            return false
        }
        if (orderStore.option_payment === ORDER_PAY_TYPE.PAYOFF && !orderStore.option_payoff?.type) {
            Alert.alert("Thông báo", 'Vui lòng chọn ngày thanh toán')
            return false;
        }

        if (orderStore.option_payment !== ORDER_PAY_TYPE.NO_PAY && orderStore.option_deposit?.is_deposit && orderStore.option_deposit?.deposit_money_option.type === OPTION_TIME_PAYMENT_DEPOSIT.DAY && !orderStore.option_deposit?.deposit_money_option.day) {
            Alert.alert("Thông báo", 'Vui lòng chọn ngày đặt cọc')
            return false;
        }

        if (orderStore.option_payment !== ORDER_PAY_TYPE.NO_PAY && orderStore.option_deposit?.is_deposit && orderStore.option_deposit?.back_deposit.type === OPTION_BACKDEPOSIT.DAY && !orderStore.option_deposit?.back_deposit.day) {
            Alert.alert("Thông báo", 'Vui lòng chọn ngày hoàn cọc')
            return false;
        }

        if (orderStore.option_payment === ORDER_PAY_TYPE.PAYOFF && !orderStore.option_deposit?.option_one_deposit.type) {
            Alert.alert("Thông báo", 'Vui lòng chọn thời gian thanh toán của kỳ')
            return false;
        }

        if (orderStore.option_payment !== ORDER_PAY_TYPE.NO_PAY && orderStore.option_deposit?.option_one_deposit.type === OPTION_PAYMENT_ONE_DEPOSIT_TYPE.DAY && !orderStore.option_deposit?.option_one_deposit.day) {
            Alert.alert("Thông báo", 'Vui lòng chọn ngày thanh toán của kỳ')
            return false;
        }

        if (orderStore.option_deposit?.is_deposit) {
            if (!orderStore.option_deposit.deposit_money_option.type) {
                Alert.alert("Thông báo", 'Vui lòng chọn đặt cọc vào')
                return false;
            }
            if (!orderStore.option_deposit.back_deposit.type) {
                Alert.alert("Thông báo", 'Vui lòng chọn ngày hoàn trả cọc')
                return false;
            }
        }

        if (orderStore.option_payment === ORDER_PAY_TYPE.MULTIPLE) {
            if (orderStore.option_deposit?.is_deposit && (!orderStore.option_deposit.deposit_money || orderStore.option_deposit.deposit_money === 0)) {
                Alert.alert("Thông báo", 'Vui lòng nhập số tiền cọc trước')
                return false;
            }
        }
        let totalAmountDeposit = 0;
        if (orderStore.option_payment === ORDER_PAY_TYPE.MULTIPLE) {
            if (orderStore.option_deposit!.data_deposit.find(x => x.price === 0)) {
                Alert.alert("Thông báo", 'Số tiền thanh toán trong các kỳ phải lớn hơn 0')
                return false;
            }
            if (orderStore.option_deposit?.is_deposit && orderStore.option_deposit.back_deposit.type === OPTION_BACKDEPOSIT.END) {
                // totalAmountDeposit = Number(orderStore.option_deposit.deposit_money);
                orderStore.option_deposit!.data_deposit.forEach((element, i) => {
                    totalAmountDeposit += Number(element.price)
                });
            } else {
                orderStore.option_deposit!.data_deposit.forEach((element, i) => {
                    totalAmountDeposit += Number(element.price)
                });
            }
            if (orderStore.total_payment_price !== totalAmountDeposit) {
                Alert.alert("Thông báo", 'Số tiền thanh toán theo các kỳ phải bằng tổng thanh toán')
                return false;
            }
        }
        if (orderStore.option_deposit?.is_deposit &&
            orderStore.option_payment === ORDER_PAY_TYPE.PAYOFF &&
            orderStore.option_deposit?.option_one_deposit.type === OPTION_PAYMENT_ONE_DEPOSIT_TYPE.NOW &&
            orderStore.option_deposit?.deposit_money_option.type === OPTION_TIME_PAYMENT_DEPOSIT.NOW &&
            orderStore.option_deposit?.back_deposit.type === OPTION_BACKDEPOSIT.END) {
            Alert.alert("Thông báo", 'Không thể hoàn trả cọc cùng vào ngày nộp cọc')
            return false;
        }
        return true;
    }

    const isValidateStep4 = () => {
        if (orderStore?.bills?.filter(x => x.isSelect === true).length === 0) {
            Alert.alert("Thông báo", 'Vui lòng chọn phiếu thanh toán')
            return false;
        }
        if (!orderStore.payment_method_id) {
            Alert.alert("Thông báo", 'Vui lòng chọn phương thức thanh toán')
            return false;
        }

        let result = cacheStore.listPaymentMethods.find(x => x.id === orderStore.payment_method_id)
        if (result && result.money_accounts && result.money_accounts.length > 0 && !orderStore.money_account_id) {
            Alert.alert("Thông báo", 'Vui lòng chọn tài khoản nhận tiền')
            return false;
        }
        return true;
    }

    const updateBag = async () => {
        try {
            let bagRealmInstance = bagRealm.getInstance();
            const realm = await bagRealmInstance.OpenRealm();
            let ids: any[] = orderStore.products.map(x => x.id);
            if (ids)
                await bagRealmInstance.deleteWithIds(ids)
        } catch (e) {
            tronLog('delete', e)
        }
    }

    const paynow = async (bills): Promise<ResponseUseCase<any>> => {
        const { sessionStore } = useCoreStores()
        let uc: ResponseUseCase<any> = {
            status: false,
            message: "",
            data: null,
        }
        let billToday = bills?.filter(el => el.isSelect == true)
        if (billToday && billToday.length > 0) {
            let promises = billToday?.map(async (bill) => {
                let param = {
                    "order_id": bill?.order_id ? bill?.order_id : null,
                    "contract_id": bill?.contract_id ? bill?.contract_id : null,
                    "payment_method_id": orderStore.payment_method_id,
                    "money_account_id": orderStore.money_account_id,
                    "sales_receipt_at": moment().format("YYYY-MM-DD"),
                    "sales_receipt": bill.amount,
                    "json_detail": [
                        {
                            "order_id": bill?.order_id ? bill?.order_id : null,
                            "contract_id": null
                        }
                    ],
                    "payer_information": {
                        "collecter_id": sessionStore.profile?.id,
                        "collecter_name": sessionStore.profile?.fullname
                    },
                    "reason": bill.descriptions,
                    "status": BillType.RECONCILIATION,
                    "income_type": bill?.income_type,
                    "payer_name": bill.payer_name,
                    "payer_address": orderStore.address_shipping?.address ? orderStore.address_shipping?.address : undefined,
                    "province": orderStore.address_shipping?.province ? orderStore.address_shipping?.province : undefined,
                    "province_gso_id": orderStore.address_shipping?.province_gso_id ? orderStore.address_shipping?.province_gso_id : undefined,
                    "district": orderStore.address_shipping?.district ? orderStore.address_shipping?.district : undefined,
                    "district_gso_id": orderStore.address_shipping?.district_gso_id ? orderStore.address_shipping?.district_gso_id : undefined,
                    "ward": orderStore.address_shipping?.ward ? orderStore.address_shipping?.ward : undefined,
                    "ward_gso_id": orderStore.address_shipping?.ward_gso_id ? orderStore.address_shipping?.ward_gso_id : undefined,
                    "allocation": null as any
                }
                return await AccountingAPI.updateIncomePlan(bill.id, param);
            });

            let results = await Promise.all(promises);
            tronLog('results', results)
            if (results.some(el => el.Status)) {
                uc.status = true;
                uc.message = results.find(el => el.Status == true)?.Message
                return uc;
            } else {
                return uc;
            }
        }
        return uc
    }

    const onPaynow = async () => {
        if (!isValidateStep4()) {
            return;
        }
        uiStore.showLoading();
        let res = await paynow(orderStore.bills);
        uiStore.hideLoading();
        if (res.status) {
            Toast.show({ title: "Bạn đã thanh toán thành công", placement: "top", backgroundColor: Colors.primary[1], duration: 3000 })
            setTimeout(() => {
                navigation.navigate('DetailOrderScreen', {
                    id: orderStore.orderResponse.id,
                    prev_screen: 'created'
                })
            }, 400)
        } else
            Toast.show({ title: res.message, placement: "top", backgroundColor: Colors.semantic[1], duration: 3000 })
    }

    const onOnBack = async () => {
        setTimeout(() => {
            navigation.goBack()
        }, 400)
    }

    const onOrder = async () => {
        uiStore.showLoading();
        let res = await orderStore.createOrder()
        if (res)
            await updateBag()
        uiStore.hideLoading();
        return res;
    }

    const onBack = () => {
        Alert.alert('Thông báo', 'Đơn hàng đang trong quá trình thanh toán. Bạn có chắc chắn thoát',
            [
                {
                    text: "Hủy bỏ",
                    onPress: () => console.log('Cancel Pressed'),
                    style: 'destructive',
                },
                {
                    text: "Đồng ý",
                    onPress: () => navigation.goBack(),
                },
            ]
            , { cancelable: false });
    }

    return (
        <View style={styles.container}>
            <Default leftButton title="Thanh toán" onPressLeft={() => onBack()} />
            {menuActive !== 3 &&
                <>
                    <View style={styles.viewContentMenu}>
                        {dataMenu.map((item, index) =>
                            <>
                                <View style={styles.viewMenu} key={index} >
                                    <TouchableOpacity style={styles.btnMenu}
                                        onPress={() => onNextStep(item.id)}
                                        disabled={item.id === 3}
                                    >
                                        <Text style={[styles.txtMenu, { color: item.id === menuActive ? Colors.primary[1] : Colors.neutral[2] }]}>{item.name}</Text>
                                    </TouchableOpacity>

                                </View>
                                {!item.not_arrow &&
                                    <Icon name="chevron-forward-outline" size={14} color={item.id === menuActive ? Colors.primary[1] : Colors.background2[3]} />
                                }
                            </>
                        )}
                    </View>
                    <Hr />
                </>
            }

            <KeyboardAwareScrollView showsVerticalScrollIndicator={false}
                contentContainerStyle={{
                    flex: 1,
                    width: '100%',
                    height: '100%',
                    paddingBottom: 50,
                }}
            >
                {/* <View style={{ height: 8 }} /> */}
                {menuActive === 0 && <ConfirmProductsStep data={orderStore.products} contact={contact} customer={customer} navigation={navigation} />}
                {menuActive === 1 && <ConfirmDeliveryStep data={orderStore.products} contact={contact} customer={customer} navigation={navigation} />}
                {menuActive === 2 && <ConfirmPaymentOrderStep data={orderStore.products} contact={contact} customer={customer} navigation={navigation} />}
                {menuActive === 3 && <ConfirmSelectPaymentMethodStep data={orderStore.products} contact={contact} customer={customer} navigation={navigation} />}
            </KeyboardAwareScrollView>
            {!keyboardStatus &&
                <>
                    {menuActive < 3 &&
                        <View style={styles.viewBottom}>
                            <TouchableOpacity onPress={() => { onNextStep() }}
                                style={styles.btnSubmit}>
                                <Text style={styles.txtOrder}>{menuActive === 2 ? 'Xác nhận' : "Tiếp tục"}</Text>
                            </TouchableOpacity>
                        </View>
                    }
                    {menuActive === 3 &&
                        <View style={styles.viewBottom}>
                            {!orderStore.hideSelectPayment &&
                                <TouchableOpacity onPress={() => { onPaynow() }}
                                    style={styles.btnSubmit}>
                                    <Text style={styles.txtOrder}>Thanh toán</Text>
                                </TouchableOpacity>
                            }
                            <TouchableOpacity onPress={() => { onOnBack() }}
                                style={styles.btnPayment}>
                                <Text style={styles.txtPayment}>{(orderStore.option_payment === ORDER_PAY_TYPE.NO_PAY || orderStore.hideSelectPayment) ? 'Hoàn tất' : 'Để thanh toán sau'}</Text>
                            </TouchableOpacity>
                        </View>
                    }
                </>
            }
        </View>
    );
})