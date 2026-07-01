import { Colors, Fonts, fontStyles } from "app-assets";
import { currencyFormat, currencyFormatToInt } from "app-common";
import { CheckBox, Hr, IconBase } from "app-component";
import { useStores } from "app-store";
import { CURRENCY_MONEY } from "core-assets";
import { ContactModel, CustomerModel, ProductOrderModel } from "core-model";
import { SHIPPING_FEE_BUYER_PAY_FOR_TYPE, SHIPPING_FEE_PAY_TYPE, SHIPPING_TYPE, datFeeShippingFor } from "core-server";
import { cacheService } from "core-service";
import { useCoreStores } from "core-store";
import { observer } from "mobx-react";
import { Input, Stack } from "native-base";
import * as React from 'react';
import { LayoutAnimation, ScrollView, Text, TouchableOpacity, View } from "react-native";
import Icon from 'react-native-vector-icons/Ionicons';
import styles from "./styles/confirm-delivery-step";
const dataPeoplePaymentShipping = [
    {
        id: SHIPPING_FEE_PAY_TYPE.BUYER,
        name: 'Người mua trả',
    },
    {
        id: SHIPPING_FEE_PAY_TYPE.SELLER,
        name: 'Người bán trả',
    },
    {
        id: SHIPPING_FEE_PAY_TYPE.BOTH,
        name: 'Chia phí',
    },
]

const dataDelivery = [
    {
        id: SHIPPING_TYPE.AT_STORE,
        name: 'Nhận tại cửa hàng',
    },
    {
        id: SHIPPING_TYPE.AT_WAREHOUSE,
        name: 'Nhận tại kho',
    },
    {
        id: SHIPPING_TYPE.BY_VENDOR,
        name: 'Chọn đối tác vận chuyển(chi phí dự kiến)',
    },

]

interface IProps {
    data: ProductOrderModel[];
    contact: ContactModel;
    customer: CustomerModel;
    navigation: any;
}
export const ConfirmDeliveryStep = observer(({ data, contact, navigation, customer }: IProps) => {
    const { orderStore } = useStores();
    const { userStore, cacheStore } = useCoreStores();

    const onNaviAddress = () => {
        navigation.navigate('OrderAddressScreen', { infoContact: contact, customer })
    }
    let valueType = cacheStore.listCustomerTypes.find(x => x.id === userStore.users_price_settings.get((contact?.id || customer?.id)!))

    React.useEffect(() => {
        orderStore!.shipping_fee_for_buyer = 0;
        orderStore!.shipping_fee_for_seller = 0;
        if (orderStore?.people_payment_shipping === SHIPPING_FEE_PAY_TYPE.BOTH) {
            let temp = orderStore.shipping_fee / 100;
            orderStore.shipping_fee_for_buyer = Math.round(temp / 2) * 100;
            orderStore.shipping_fee_for_seller = orderStore.shipping_fee - orderStore.shipping_fee_for_buyer;
        }

    }, [orderStore?.people_payment_shipping, orderStore?.shipping_fee,])

    React.useEffect(() => {
        if (orderStore?.people_payment_shipping === SHIPPING_FEE_PAY_TYPE.BUYER && orderStore.shipping_fee_buyer_pay_type === SHIPPING_FEE_BUYER_PAY_FOR_TYPE.SELLER) {
            orderStore.shipping_fee_for_buyer = orderStore.shipping_fee;
        }
    }, [orderStore?.shipping_fee_buyer_pay_type])

    React.useEffect(() => {
        if (!orderStore?.shipping_fee) return;
        if (orderStore?.shipping_fee_for_seller) {
            orderStore!.shipping_fee_for_buyer = orderStore.shipping_fee - orderStore?.shipping_fee_for_seller;
        } else {
            orderStore!.shipping_fee_for_buyer = orderStore.shipping_fee;
        }
    }, [orderStore?.shipping_fee_for_seller])

    React.useEffect(() => {
        if (!orderStore?.shipping_fee) return;
        if (orderStore?.shipping_fee_for_buyer) {
            orderStore!.shipping_fee_for_seller = orderStore.shipping_fee - orderStore?.shipping_fee_for_buyer;
        } else {
            orderStore!.shipping_fee_for_seller = orderStore.shipping_fee;
        }
    }, [orderStore?.shipping_fee_for_buyer])

    const onChangeShippingFee = (value) => {
        let newValue = value.length === 0 ? 0 : value;
        orderStore!.shipping_fee = Number(currencyFormatToInt(newValue));
        orderStore.people_payment_shipping = SHIPPING_FEE_PAY_TYPE.SELLER;
    }

    return (
        <View style={styles.container}>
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
            <ScrollView contentContainerStyle={{ paddingBottom: 70 }} showsVerticalScrollIndicator={false}>

                <Hr />
                <Stack padding={3} space={3}>
                    <Text style={fontStyles.titleLarge}>Thông tin vận chuyển</Text>
                    {dataDelivery.map((item) =>
                        <View key={item.id}>
                            <TouchableOpacity onPress={() => {
                                LayoutAnimation.easeInEaseOut();
                                orderStore.shipping_type = item.id
                                orderStore.receive_at_pos_id = undefined;
                                orderStore.ship_vendor_id = undefined;
                                orderStore.address_shipping = undefined;
                            }}>
                                <Stack flexDirection="row" alignItems={"center"}>
                                    <Icon name={orderStore.shipping_type === item.id ? 'radio-button-on-outline' : "ellipse-outline"}
                                        size={14}
                                        color={orderStore.shipping_type === item.id ? Colors.primary[1] : Colors.neutral[2]}
                                        style={{ marginRight: 8 }} />
                                    <Text style={styles.txtItem}>{item.name}</Text>
                                </Stack>
                            </TouchableOpacity>
                            <ScrollView style={{ maxHeight: 300 }}>
                                {orderStore.shipping_type === item.id && orderStore.shipping_type === SHIPPING_TYPE.AT_STORE && cacheStore.listPOSAddress.length > 0 &&
                                    <Stack space={1} marginTop={2}>
                                        {cacheStore.listPOSAddress.map((obj, index) =>
                                            <TouchableOpacity key={index}
                                                onPress={() => orderStore.receive_at_pos_id = obj.id}
                                                style={orderStore.receive_at_pos_id === obj.id ? styles.btnShippingActive : styles.btnShipping}>
                                                <Stack flexDirection={'row'} alignItems="center">
                                                    <Text style={styles.txtShippingPartner}>{obj.name}</Text>
                                                </Stack>
                                            </TouchableOpacity>
                                        )}
                                    </Stack>
                                }
                            </ScrollView>
                            <ScrollView style={{ maxHeight: 300 }}>
                                {orderStore.shipping_type === item.id && orderStore.shipping_type === SHIPPING_TYPE.AT_WAREHOUSE && cacheStore.warehouses.length > 0 &&
                                    <Stack space={1} marginTop={2}>
                                        {cacheStore.warehouses.map((obj, index) =>
                                            <TouchableOpacity key={index}
                                                onPress={() => orderStore.warehouse = obj}
                                                style={orderStore.warehouse?.id === obj.id ? styles.btnShippingActive : styles.btnShipping}>
                                                <Stack flexDirection={'row'} alignItems="center">
                                                    <Text style={styles.txtShippingPartner}>{obj.name}</Text>
                                                </Stack>
                                            </TouchableOpacity>
                                        )}
                                    </Stack>
                                }
                            </ScrollView>

                            {orderStore.shipping_type === item.id && orderStore.shipping_type === SHIPPING_TYPE.BY_VENDOR && cacheService.listShipVendors.length > 0 &&
                                <ScrollView style={{ maxHeight: 300 }}>
                                    <Stack space={1} marginTop={2}>
                                        {cacheService.listShipVendors.map((obj) =>
                                            <TouchableOpacity key={obj.id}
                                                onPress={() => orderStore.ship_vendor_id = obj.id}
                                                style={orderStore.ship_vendor_id === obj.id ? styles.btnShippingActive : styles.btnShipping}>
                                                <Stack flexDirection={'row'} alignItems="center">
                                                    <Text style={styles.txtShippingPartner}>{obj.name}</Text>
                                                </Stack>
                                            </TouchableOpacity>
                                        )}
                                    </Stack>
                                </ScrollView>
                            }
                            {orderStore.shipping_type === item.id && orderStore?.shipping_type === SHIPPING_TYPE.BY_VENDOR &&
                                <View style={{ marginVertical: 8, flexDirection: 'row', alignItems: 'center' }}>
                                    <Text style={[fontStyles.titleLarge, { flex: 1 }]}>Phí vận chuyển:</Text>
                                    <Input
                                        flex={1}
                                        placeholderTextColor={Colors.neutral[5]}
                                        style={styles.inputDiscount}
                                        variant={'unstyled'}
                                        placeholder="Nhập tiền phí vận chuyển"
                                        underlineColorAndroid="transparent"
                                        keyboardType="number-pad"
                                        onChangeText={(value) => onChangeShippingFee(value)}
                                        value={isNaN(Number(orderStore?.shipping_fee || 0)) ? ""
                                            : currencyFormat(orderStore?.shipping_fee)}
                                    />
                                    <Text>{CURRENCY_MONEY.VND}</Text>
                                </View>
                            }

                            {item.id === SHIPPING_TYPE.BY_VENDOR && orderStore?.shipping_type === SHIPPING_TYPE.BY_VENDOR && orderStore?.shipping_fee > 0 &&
                                <>
                                    <Hr style={{ height: 8, backgroundColor: Colors.background2[1] }} />
                                    <Stack padding={3} space={3}>
                                        <Text style={fontStyles.titleLarge}>Người trả phí vận chuyển</Text>
                                        {dataPeoplePaymentShipping.map((item) =>
                                            <View key={item.id}>
                                                <TouchableOpacity onPress={() => {
                                                    orderStore.people_payment_shipping = item.id
                                                }}>
                                                    <Stack flexDirection="row" alignItems={"center"}>
                                                        <Icon name={orderStore.people_payment_shipping === item.id ? 'radio-button-on-outline' : "ellipse-outline"} size={16} color={Colors.neutral[2]} style={{ marginRight: 8 }} />
                                                        <Text style={styles.txtItem}>{item.name}</Text>
                                                    </Stack>
                                                </TouchableOpacity>
                                                {orderStore.people_payment_shipping === SHIPPING_FEE_PAY_TYPE.BOTH && orderStore.people_payment_shipping === item.id &&
                                                    <View>
                                                        <View style={{ flexDirection: 'row', alignItems: 'center' }}>
                                                            <Text style={{ flex: 1 }}>Người bán</Text>
                                                            <Input
                                                                variant={'unstyled'}
                                                                placeholder="Nhập tiền phí"
                                                                underlineColorAndroid="transparent"
                                                                keyboardType="number-pad"
                                                                editable={!orderStore.shipping_fee || orderStore.shipping_fee === 0}
                                                                onChangeText={(value) => {
                                                                    let newValue = value.length === 0 ? 0 : value;
                                                                    orderStore!.shipping_fee_for_seller = Number(currencyFormatToInt(newValue));
                                                                }}
                                                                flex={1}
                                                                placeholderTextColor={Colors.neutral[5]}
                                                                style={styles.inputDiscount}
                                                                value={!isNaN(Number(orderStore?.shipping_fee_for_seller)) && String(orderStore?.shipping_fee_for_seller) !== "0" ?
                                                                    currencyFormat(orderStore?.shipping_fee_for_seller) : ""}
                                                            />
                                                            <Text>{CURRENCY_MONEY.VND}</Text>
                                                        </View>
                                                        <View style={{ flexDirection: 'row', alignItems: 'center' }}>
                                                            <Text style={{ flex: 1 }}>Người mua</Text>
                                                            <Input
                                                                flex={1}
                                                                placeholderTextColor={Colors.neutral[5]}
                                                                style={styles.inputDiscount}
                                                                editable={!orderStore.shipping_fee || orderStore.shipping_fee === 0}
                                                                onChangeText={(value) => {
                                                                    let newValue = value.length === 0 ? 0 : value;
                                                                    orderStore!.shipping_fee_for_buyer = Number(currencyFormatToInt(newValue));
                                                                }}
                                                                variant={'unstyled'}
                                                                placeholder="Nhập tiền phí"
                                                                underlineColorAndroid="transparent"
                                                                keyboardType="number-pad"
                                                                value={orderStore?.shipping_fee_for_buyer && !isNaN(orderStore?.shipping_fee_for_buyer) && String(orderStore?.shipping_fee_for_buyer) !== "0" ?
                                                                    currencyFormat(orderStore?.shipping_fee_for_buyer) : ""}

                                                            />
                                                            <Text>{CURRENCY_MONEY.VND}</Text>
                                                        </View>
                                                        <View>
                                                            <Text style={fontStyles.titleLarge}>Người mua sẽ trả phí</Text>
                                                            <Stack space={2} mt={2}>
                                                                {datFeeShippingFor.map((obj, j) =>
                                                                    <TouchableOpacity
                                                                        key={j}
                                                                        style={{ flexDirection: 'row' }}
                                                                        onPress={() => {
                                                                            orderStore.shipping_fee_buyer_pay_type = obj.id
                                                                        }}>
                                                                        <Icon name={orderStore.shipping_fee_buyer_pay_type === obj.id ? 'radio-button-on-outline' : "ellipse-outline"} size={16} color={Colors.neutral[2]} style={{ marginRight: 8 }} />
                                                                        <Text>{obj.id === SHIPPING_FEE_BUYER_PAY_FOR_TYPE.SHIP_VENDOR ? "Trả trực tiếp cho đối tác vận chuyển" : "Trả cho người bán"}</Text>
                                                                    </TouchableOpacity>
                                                                )}
                                                            </Stack>
                                                        </View>
                                                    </View>
                                                }
                                                {orderStore.people_payment_shipping === SHIPPING_FEE_PAY_TYPE.BUYER && orderStore.people_payment_shipping === item.id &&
                                                    <Stack space={2} p={4}>
                                                        {datFeeShippingFor.map((obj, j) =>
                                                            <TouchableOpacity
                                                                key={j}
                                                                style={{ flexDirection: 'row' }}
                                                                onPress={() => {
                                                                    orderStore.shipping_fee_buyer_pay_type = obj.id
                                                                }}>
                                                                <Icon name={orderStore.shipping_fee_buyer_pay_type === obj.id ? 'radio-button-on-outline' : "ellipse-outline"} size={16} color={Colors.neutral[2]} style={{ marginRight: 8 }} />
                                                                <Text>{obj.id === SHIPPING_FEE_BUYER_PAY_FOR_TYPE.SHIP_VENDOR ? "Trả trực tiếp cho đối tác vận chuyển" : "Trả cho người bán"}</Text>
                                                            </TouchableOpacity>
                                                        )}
                                                    </Stack>
                                                }
                                            </View>
                                        )}
                                    </Stack>
                                </>
                            }
                        </View>
                    )}
                    {orderStore?.shipping_fee_buyer_pay_type === SHIPPING_FEE_BUYER_PAY_FOR_TYPE.SELLER &&
                        <CheckBox label={"Tách riêng phiếu thu cho phí vận chuyển"} onPress={() => {
                            orderStore!.shipping_fee_in_separate_bill = !orderStore.shipping_fee_in_separate_bill;
                        }}
                            isChecked={orderStore.shipping_fee_in_separate_bill}
                        />
                    }
                </Stack>
                <Hr />
                {orderStore.shipping_type === SHIPPING_TYPE.BY_VENDOR &&
                    <Stack padding={3} space={2}>
                        <Text style={fontStyles.titleLarge}>Địa chỉ giao hàng</Text>
                        <TouchableOpacity onPress={() => { onNaviAddress() }}>
                            {orderStore.address_shipping ?
                                <Stack flexDirection={"row"} justifyContent="space-between" alignItems={"center"}>
                                    <Stack>
                                        <Text style={fontStyles.title}>{orderStore.address_shipping?.name} | {orderStore.address_shipping?.phone_number}</Text>
                                        <Text style={styles.txtAddress}>{orderStore.address_shipping?.address}, {orderStore.address_shipping?.ward}, {orderStore.address_shipping?.district}, {orderStore.address_shipping?.province}</Text>
                                    </Stack>
                                    <Icon name="chevron-forward-outline" size={18} />
                                </Stack>
                                :
                                <Text style={{ fontFamily: Fonts.family.SFProDisplay, color: Colors.primary[1] }}>Chọn địa chỉ giao hàng</Text>
                            }
                        </TouchableOpacity>
                    </Stack>
                }

                <Hr />
                <Stack padding={3} space={2}>
                    <Text style={fontStyles.titleLarge}>Chi tiết thanh toán</Text>
                    <Stack flexDirection={"row"} justifyContent="space-between" alignItems={"center"}>
                        <Text style={styles.txtSubPrice}>Tổng tiền hàng</Text>
                        <Text style={styles.txtSubPrice1}>{currencyFormat(orderStore.total_price)} {CURRENCY_MONEY.VND}</Text>
                    </Stack>
                    <Stack flexDirection={"row"} justifyContent="space-between" alignItems={"center"}>
                        <Text style={styles.txtSubPrice}>Thuế & phí</Text>
                        <Text style={styles.txtSubPrice1}>{currencyFormat(orderStore.totalTax)} {CURRENCY_MONEY.VND}</Text>
                    </Stack>
                    {/* <Stack flexDirection={"row"} justifyContent="space-between" alignItems={"center"}>
                        <Text style={styles.txtSubPrice}>Khuyến mãi & giảm giá</Text>
                        <Text style={styles.txtSubPrice}>-{currencyFormat(0)} {CURRENCY_MONEY.VND}</Text>
                    </Stack> */}
                    <Stack flexDirection={"row"} justifyContent="space-between" alignItems={"center"}>
                        <Text style={styles.txtSubPrice}>Chiết khấu</Text>
                        <Text style={styles.txtSubPrice1}>{currencyFormat(orderStore?.total_discount)} {CURRENCY_MONEY.VND}</Text>
                    </Stack>
                    <Stack flexDirection={"row"} justifyContent="space-between" alignItems={"center"}>
                        <Text style={styles.txtSubPrice}>Phí vận chuyển</Text>
                        <Text style={styles.txtSubPrice1}>{currencyFormat(0)} {CURRENCY_MONEY.VND}</Text>
                    </Stack>
                    <Hr />
                    <Stack flexDirection={"row"} justifyContent="space-between" alignItems={"center"}>
                        <Text style={fontStyles.titleLarge}>Tổng</Text>
                        <Text style={fontStyles.txtPriceXL}>{currencyFormat(orderStore.total_payment_price)} {CURRENCY_MONEY.VND}</Text>
                    </Stack>
                </Stack>
            </ScrollView>
        </View >
    );
})