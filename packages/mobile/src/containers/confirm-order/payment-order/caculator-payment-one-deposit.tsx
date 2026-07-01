import { Colors, Fonts, fontStyles } from "app-assets";
import { currencyFormat, currencyFormatToInt } from "app-common";
import { DatePickerCustom } from "app-component";
import { CURRENCY_MONEY, hitSlop } from "core-assets";
import { CreateBillWithOrderNoPayProvider } from "core-modules";
import { OPTION_BACKDEPOSIT, OPTION_PAYMENT_ONE_DEPOSIT_TYPE, OPTION_TIME_PAYMENT_DEPOSIT } from "core-server";
import { observer } from 'mobx-react';
import moment from "moment";
import { Input, Stack } from "native-base";
import * as React from 'react';
import { LayoutAnimation, Platform, StyleSheet, Text, TouchableOpacity, View } from "react-native";
import Icon from "react-native-vector-icons/Ionicons";
import { OrderStore } from "../../../mobx-store/stores/OrderStore";

const dataBackDeposit = [
    {
        type: OPTION_BACKDEPOSIT.END,
        name: 'Cùng kỳ thanh toán',
    },
    {
        type: OPTION_BACKDEPOSIT.DAY,
        name: 'Hoàn trả ngày',
    },
]

const dataTimePaymentDeposit = [
    {
        type: OPTION_TIME_PAYMENT_DEPOSIT.NOW,
        name: 'Nộp cọc ngay',
    },
    {
        type: OPTION_TIME_PAYMENT_DEPOSIT.FIRST_DEPOSIT,
        name: 'Nộp cọc cùng kỳ thanh toán',
    },
    {
        type: OPTION_TIME_PAYMENT_DEPOSIT.DAY,
        name: 'Nhập ngày',
    },
]

const paymentOneDepositType = [
    {
        type: OPTION_PAYMENT_ONE_DEPOSIT_TYPE.NOW,
        name: 'Thanh toán ngay',
    },
    {
        type: OPTION_PAYMENT_ONE_DEPOSIT_TYPE.DAY,
        name: 'Nhập ngày',
    },
]


interface IProps {
    total_payment_price: number
    orderStore: OrderStore | CreateBillWithOrderNoPayProvider;
}
export const CaculatorPaymentOneDeposit = observer(({ orderStore, total_payment_price }: IProps) => {
    const [showDeposit, setShowDeposit] = React.useState(false);
    React.useEffect(() => {
        if (!orderStore?.option_deposit?.is_deposit)
            orderStore!.option_deposit!.option_one_deposit = {
                type: OPTION_PAYMENT_ONE_DEPOSIT_TYPE.NOW,
                day: moment().valueOf()
            }
    }, [])

    React.useEffect(() => {
        setShowDeposit(true)
    }, [orderStore?.option_deposit?.is_deposit])

    const onChangePriceDiscount = (value) => {
        LayoutAnimation.easeInEaseOut();
        let newValue = currencyFormatToInt(value);
        if (newValue > total_payment_price)
            orderStore!.option_deposit!.deposit_money = Number(total_payment_price);
        else {
            orderStore!.option_deposit!.deposit_money = Number(currencyFormatToInt(value))
        }
    }

    const onSelectBackOptionDeposit = (item: OPTION_BACKDEPOSIT) => {
        LayoutAnimation.easeInEaseOut();
        if (item === OPTION_BACKDEPOSIT.DAY)
            orderStore.option_deposit!.back_deposit = {
                day: undefined,
                type: item,
            }
        else {
            orderStore.option_deposit!.back_deposit = {
                type: item,
                day: orderStore.option_deposit!.option_one_deposit!.day,
            }
        }
    }

    const onSelectTimeOptionPaymentDeposit = (item: OPTION_TIME_PAYMENT_DEPOSIT) => {
        LayoutAnimation.easeInEaseOut();
        if (item === OPTION_TIME_PAYMENT_DEPOSIT.DAY)
            orderStore!.option_deposit!.deposit_money_option = {
                day: undefined,
                type: item,
            }

        else if (item === OPTION_TIME_PAYMENT_DEPOSIT.FIRST_DEPOSIT) {
            orderStore!.option_deposit!.deposit_money_option = {
                day: orderStore?.option_deposit!.option_one_deposit!.day,
                type: item,
            }
            orderStore!.option_deposit!.back_deposit = {
                type: OPTION_BACKDEPOSIT.DAY,
                day: undefined
            }
        } else {
            orderStore!.option_deposit!.deposit_money_option = {
                type: item,
                day: moment().valueOf(),
            }
        }
    }


    const buildDataDeposit = () => {
        orderStore!.option_deposit!.data_deposit = [];
        let totalPriceTemp = total_payment_price;
        if (orderStore?.option_deposit?.back_deposit.type === OPTION_BACKDEPOSIT.END) {
            totalPriceTemp = total_payment_price - orderStore?.option_deposit!.deposit_money
        }
        for (let index = 0; index < orderStore!.option_deposit!.total_pay; index++) {
            let depositDay = {
                day: moment().add('month', index).valueOf(),
                price: totalPriceTemp,
            }
            orderStore!.option_deposit!.data_deposit = [...orderStore!.option_deposit!.data_deposit, depositDay]
        }

    }

    const onSelectDeposit = (value) => {
        LayoutAnimation.easeInEaseOut();
        if (!value) {
            orderStore!.option_deposit!.deposit_money = 0;
            orderStore!.option_deposit!.option_one_deposit = {
                type: OPTION_PAYMENT_ONE_DEPOSIT_TYPE.NOW,
                day: moment().valueOf()
            }
        }
        orderStore!.option_deposit!.is_deposit = value
        if (value) {
            let priceItem = 0;
            if (total_payment_price >= 300000 && total_payment_price < 1000000) {
                let priceTemp = Math.round(total_payment_price / 100000)
                let priceMod: any = priceTemp * 30 / 100;
                priceItem = priceMod.toFixed(1) * 100000;
            }
            if (total_payment_price >= 1000000) {
                let priceTemp = Math.round(total_payment_price / 1000000)
                let priceMod: any = priceTemp * 30 / 100;
                priceItem = priceMod.toFixed(1) * 1000000;
            }

            orderStore!.option_deposit!.deposit_money = priceItem;
            orderStore!.option_deposit!.deposit_money_option.day = moment().valueOf();
            orderStore!.option_deposit!.back_deposit.day = moment().valueOf();
            orderStore!.option_deposit!.option_one_deposit = {}
        }
        setShowDeposit(value)
        buildDataDeposit();
    }

    const onSelectOptionPaymentOneDeposit = (item: OPTION_PAYMENT_ONE_DEPOSIT_TYPE) => {
        LayoutAnimation.easeInEaseOut();
        if (item === OPTION_PAYMENT_ONE_DEPOSIT_TYPE.DAY)
            orderStore!.option_deposit!.option_one_deposit = {
                day: undefined,
                type: item,
            }
        else {
            orderStore!.option_deposit!.option_one_deposit = {
                type: item,
                day: moment().valueOf()
            }
        }

        if (orderStore?.option_deposit?.is_deposit) {
            if (orderStore?.option_deposit?.deposit_money_option.type === OPTION_TIME_PAYMENT_DEPOSIT.FIRST_DEPOSIT) {
                orderStore!.option_deposit.deposit_money_option.day = moment().valueOf()
            }
            if (orderStore?.option_deposit?.back_deposit.type === OPTION_BACKDEPOSIT.END) {
                orderStore!.option_deposit.deposit_money_option.day = moment().valueOf()
            }
        }
    }

    const renderSelectDateBackDeposit = () => {
        let minimumDate: any = undefined;
        let dateSelect: any = undefined;
        if (orderStore!.option_deposit!.deposit_money_option!.day) {
            minimumDate = moment(orderStore!.option_deposit!.deposit_money_option!.day).add('day', 1)
            if (orderStore?.option_deposit?.back_deposit.day && moment(orderStore?.option_deposit?.back_deposit.day).endOf('date').valueOf() > moment(orderStore!.option_deposit!.deposit_money_option!.day).endOf('date').valueOf()) {
                dateSelect = moment(orderStore?.option_deposit?.back_deposit.day);
            }
            else
                dateSelect = minimumDate;
        }
        orderStore!.option_deposit!.back_deposit.day = dateSelect ? moment(dateSelect).valueOf() : undefined;

        return <Stack flexDirection={"row"} alignItems="center">
            <DatePickerCustom
                date={dateSelect}
                onChangeDate={(date) => {
                    onSelectDateBackDeposit(date)
                }}
                minimumDate={minimumDate}
                style={styles.selectDate}
                mode="date"
                format="DD/MM/YYYY"
                renderCustomView={() => <View style={{ borderBottomWidth: 1, paddingBottom: 4, borderColor: Colors.neutral[3] }}>
                    <Text style={[fontStyles.txtNormal]}>{orderStore.option_deposit?.back_deposit?.day ?
                        moment(orderStore.option_deposit!.back_deposit!.day).format('DD/MM/YYYY') : "Nhập ngày"}
                    </Text>
                </View>}
            />
        </Stack>
    }

    const onSelectDateBackDeposit = (value) => {
        orderStore!.option_deposit!.back_deposit!.day = value.valueOf();
        if (moment(orderStore?.option_deposit!.back_deposit!.day).format('DDMMYYYY') === moment(orderStore?.option_deposit!.option_one_deposit!.day).format('DDMMYYYY')) {
            orderStore!.option_deposit!.back_deposit.type = OPTION_BACKDEPOSIT.END;
        }
    }

    const onSelectDateDeposit = (value) => {
        orderStore!.option_deposit!.deposit_money_option!.day = value.valueOf();

        if (orderStore?.option_deposit?.back_deposit.type === OPTION_BACKDEPOSIT.DAY
            && moment(orderStore?.option_deposit?.back_deposit.day).format('DDMMYYYY') === moment(orderStore?.option_deposit!.deposit_money_option!.day).format('DDMMYYYY')) {
            orderStore!.option_deposit!.back_deposit.day = undefined;
        }
        if (moment(orderStore?.option_deposit!.deposit_money_option!.day).format('DDMMYYYY') === moment(orderStore?.option_deposit!.option_one_deposit!.day).format('DDMMYYYY')) {
            orderStore!.option_deposit!.deposit_money_option.type = OPTION_TIME_PAYMENT_DEPOSIT.FIRST_DEPOSIT;
        }
    }

    const onSelectDatePaymentOption = (value) => {
        orderStore!.option_deposit!.option_one_deposit!.day = value.valueOf();
        if (orderStore?.option_deposit?.is_deposit) {
            if (moment(orderStore?.option_deposit!.option_one_deposit!.day).format('DDMMYYYY') === moment(orderStore?.option_deposit!.deposit_money_option!.day).format('DDMMYYYY'))
                orderStore!.option_deposit!.deposit_money_option = {
                    day: value.valueOf(),
                    type: OPTION_TIME_PAYMENT_DEPOSIT.FIRST_DEPOSIT,
                }
            if (orderStore!.option_deposit!.deposit_money_option!.type === OPTION_TIME_PAYMENT_DEPOSIT.FIRST_DEPOSIT) {
                orderStore!.option_deposit!.deposit_money_option!.day = value.valueOf();
            }
            if (orderStore?.option_deposit!.deposit_money_option.type === OPTION_TIME_PAYMENT_DEPOSIT.FIRST_DEPOSIT &&
                moment(orderStore?.option_deposit!.option_one_deposit!.day).format('DDMMYYYY') === moment(orderStore?.option_deposit!.back_deposit!.day).format('DDMMYYYY')) {
                orderStore!.option_deposit!.back_deposit = {
                    day: undefined,
                    type: OPTION_BACKDEPOSIT.END
                }
            }
            if (orderStore?.option_deposit!.deposit_money_option.type === OPTION_TIME_PAYMENT_DEPOSIT.FIRST_DEPOSIT &&
                moment(orderStore?.option_deposit!.option_one_deposit!.day).format('DDMMYYYY') === moment(orderStore?.option_deposit!.back_deposit!.day).format('DDMMYYYY')) {
                orderStore!.option_deposit!.back_deposit = {
                    day: undefined,
                    type: OPTION_BACKDEPOSIT.END
                }
            }
            if (orderStore?.option_deposit.back_deposit.type === OPTION_BACKDEPOSIT.END || moment(orderStore?.option_deposit!.option_one_deposit!.day).format('DDMMYYYY') === moment(orderStore?.option_deposit!.back_deposit!.day).format('DDMMYYYY')) {
                orderStore!.option_deposit!.back_deposit = {
                    day: value.valueOf(),
                    type: OPTION_BACKDEPOSIT.END
                }
            }
        }
    }

    let dataBackDepositTemp = dataBackDeposit;
    if (orderStore?.option_deposit?.deposit_money_option.type === OPTION_TIME_PAYMENT_DEPOSIT.FIRST_DEPOSIT) {
        dataBackDepositTemp = dataBackDepositTemp.filter(x => x.type !== OPTION_BACKDEPOSIT.END)
    }

    return (
        <Stack space={3} >
            <Stack backgroundColor={orderStore.option_deposit?.is_deposit ? Colors.primary[2] : 'transparent'} space={3}>
                <View
                    style={[styles.btnDeposit, { backgroundColor: orderStore.option_deposit?.is_deposit ? Colors.primary[3] : 'transparent', paddingLeft: 24 }]}
                >
                    <Stack flexDirection={"row"} alignItems="center">
                        <Stack flexDirection={'row'}>
                            <Text style={fontStyles.title}>Cọc trước:</Text>
                            <TouchableOpacity onPress={() => onSelectDeposit(true)}>
                                <Stack flexDirection={'row'} alignItems="center" marginX={4}>
                                    <Icon name={orderStore.option_deposit?.is_deposit ? 'radio-button-on-outline' : "ellipse-outline"} size={16}
                                        color={Colors.neutral[2]}
                                        style={{ marginRight: 4 }}
                                    />
                                    <Text>Có</Text>
                                </Stack>
                            </TouchableOpacity>
                            <TouchableOpacity onPress={() => onSelectDeposit(false)}>
                                <Stack flexDirection={'row'} alignItems="center">
                                    <Icon name={orderStore.option_deposit?.is_deposit ? "ellipse-outline" : 'radio-button-on-outline'} size={16}
                                        style={{ marginRight: 4 }}
                                        color={Colors.neutral[2]}
                                    />
                                    <Text>Không</Text>
                                </Stack>
                            </TouchableOpacity>
                        </Stack>

                    </Stack>
                    {orderStore.option_deposit?.is_deposit &&
                        <TouchableOpacity hitSlop={hitSlop}
                            onPress={() => {
                                LayoutAnimation.easeInEaseOut();
                                setShowDeposit(!showDeposit)
                            }}
                        >
                            <Icon name={!showDeposit ? 'ios-chevron-forward' : "ios-chevron-down"} color={Colors.primary[1]} size={18} />
                        </TouchableOpacity>
                    }
                </View>
                {showDeposit && orderStore.option_deposit?.is_deposit &&
                    <Stack space={3} paddingBottom={2} paddingLeft={6}>
                        <Stack flexDirection={"row"} alignItems="center">
                            <Text style={fontStyles.txtNormal}>Số tiền:</Text>
                            <Input
                                margin={0}
                                fontSize={14}
                                padding={Platform.OS === 'android' ? 0 : 1}
                                paddingLeft={2}
                                paddingRight={2}
                                width={120} textAlign="right"
                                variant={'underlined'}
                                underlineColorAndroid="transparent"
                                keyboardType="number-pad"
                                borderColor={orderStore.option_deposit!.deposit_money > 0 ? 'gray.300' : 'red.500'}
                                value={currencyFormat(orderStore.option_deposit!.deposit_money)}
                                onChangeText={onChangePriceDiscount}
                            />
                            <Text>{CURRENCY_MONEY.VND}</Text>
                        </Stack>
                        <Stack space={2}>
                            <Text style={fontStyles.txtNormal}>Đặt cọc vào:</Text>
                            {dataTimePaymentDeposit.map((item, index) =>
                                <TouchableOpacity activeOpacity={1} key={index} style={styles.btnSelect} onPress={() => { onSelectTimeOptionPaymentDeposit(item.type) }}>
                                    <Icon name={orderStore.option_deposit?.deposit_money_option.type === item.type ? 'radio-button-on-outline' : "ellipse-outline"} size={14}
                                        style={{ marginRight: 8 }}
                                        color={Colors.neutral[2]}
                                    />
                                    {item.type !== OPTION_TIME_PAYMENT_DEPOSIT.DAY ?
                                        <Text style={[fontStyles.txtNormal]}>{item.name}</Text>
                                        :
                                        orderStore.option_deposit?.deposit_money_option.type === OPTION_TIME_PAYMENT_DEPOSIT.DAY && orderStore.option_deposit?.deposit_money_option.type === item.type ?
                                            <Stack flexDirection={"row"} alignItems="center">
                                                <DatePickerCustom
                                                    date={orderStore.option_deposit?.deposit_money_option?.day ? moment(orderStore.option_deposit?.deposit_money_option.day) : moment().add('day', 1)}
                                                    onChangeDate={(date) => {
                                                        onSelectDateDeposit(date)
                                                    }}
                                                    minimumDate={new Date(moment().add('day', 1).valueOf())}
                                                    style={styles.selectDate}
                                                    mode="date"
                                                    format="DD/MM/YYYY"
                                                    renderCustomView={() => <View style={{ borderBottomWidth: 1, paddingBottom: 4, borderColor: Colors.neutral[3] }}>
                                                        <Text style={[fontStyles.txtNormal]}>{orderStore.option_deposit?.deposit_money_option?.day ?
                                                            moment(orderStore.option_deposit!.deposit_money_option!.day).format('DD/MM/YYYY') : "Nhập ngày"}
                                                        </Text>
                                                    </View>}
                                                />
                                            </Stack>
                                            :
                                            <View style={{ borderBottomWidth: 1, paddingBottom: 4, borderColor: Colors.neutral[3] }}>
                                                <Text style={[fontStyles.txtNeutral2]}>Nhập ngày</Text>
                                            </View>
                                    }
                                </TouchableOpacity>
                            )}
                        </Stack>
                        <Stack space={2}>
                            <Text style={fontStyles.txtNormal}>Hoàn trả cọc</Text>
                            {dataBackDepositTemp.map((item, index) =>
                                <TouchableOpacity activeOpacity={1} key={index} style={styles.btnSelect} onPress={() => { onSelectBackOptionDeposit(item.type) }}>
                                    <Icon name={orderStore.option_deposit?.back_deposit.type === item.type ? 'radio-button-on-outline' : "ellipse-outline"} size={14}
                                        color={Colors.neutral[2]}
                                        style={{ marginRight: 8 }} />
                                    {item.type !== OPTION_BACKDEPOSIT.DAY ?
                                        <Text style={[fontStyles.txtNormal]}>{item.name}</Text>
                                        :
                                        orderStore.option_deposit?.back_deposit.type === OPTION_BACKDEPOSIT.DAY && orderStore.option_deposit?.back_deposit.type === item.type ?
                                            renderSelectDateBackDeposit()
                                            :
                                            <View style={{ borderBottomWidth: 1, paddingBottom: 4, borderColor: Colors.neutral[3] }}>
                                                <Text style={[fontStyles.txtNeutral2]}>Nhập ngày</Text>
                                            </View>
                                    }
                                </TouchableOpacity>
                            )}
                        </Stack>
                    </Stack>
                }
            </Stack>
            <Stack space={2} paddingLeft={6}>
                <Text style={fontStyles.title}>Thanh toán đơn hàng vào:</Text>
                {paymentOneDepositType.map((item, index) =>
                    <>
                        <TouchableOpacity activeOpacity={1} key={index} style={styles.btnSelect} onPress={() => { onSelectOptionPaymentOneDeposit(item.type) }}>

                            <Icon name={orderStore.option_deposit?.option_one_deposit?.type === item.type ? 'radio-button-on-outline' : "ellipse-outline"} size={14}
                                color={Colors.neutral[2]}
                                style={{ marginRight: 8 }} />
                            {item.type !== OPTION_PAYMENT_ONE_DEPOSIT_TYPE.DAY ?
                                <Text style={[fontStyles.txtNormal]}>{item.name}</Text>
                                :
                                orderStore.option_deposit?.option_one_deposit?.type === OPTION_PAYMENT_ONE_DEPOSIT_TYPE.DAY && orderStore.option_deposit?.option_one_deposit?.type === item.type ?
                                    <Stack flexDirection={"row"} alignItems="center">
                                        <DatePickerCustom
                                            date={moment(orderStore.option_deposit?.option_one_deposit?.day || moment().add(1, 'day'))}
                                            onChangeDate={(date) => {
                                                onSelectDatePaymentOption(date)
                                            }}
                                            minimumDate={new Date(moment().add(1, 'day').valueOf())}
                                            style={styles.selectDate}
                                            mode="date"
                                            format="DD/MM/YYYY"
                                            renderCustomView={() => <View style={{ borderBottomWidth: 1, paddingBottom: 4, borderColor: Colors.neutral[3] }}>
                                                <Text style={[fontStyles.txtNormal]}>{orderStore.option_deposit?.option_one_deposit?.day ?
                                                    moment(orderStore.option_deposit!.option_one_deposit!.day).format('DD/MM/YYYY') : "Nhập ngày"}
                                                </Text>
                                            </View>}
                                        />
                                    </Stack>
                                    :
                                    <View style={{ borderBottomWidth: 1, paddingBottom: 4, borderColor: Colors.neutral[3] }}>
                                        <Text style={[fontStyles.txtNeutral2]}>Nhập ngày</Text>
                                    </View>
                            }

                        </TouchableOpacity>
                        {item.type === OPTION_PAYMENT_ONE_DEPOSIT_TYPE.NOW &&
                            orderStore.option_deposit?.is_deposit &&
                            orderStore.option_deposit?.option_one_deposit?.type === OPTION_PAYMENT_ONE_DEPOSIT_TYPE.NOW &&
                            orderStore.option_deposit?.deposit_money_option?.type === OPTION_TIME_PAYMENT_DEPOSIT.NOW &&
                            orderStore.option_deposit?.back_deposit?.type === OPTION_BACKDEPOSIT.END &&
                            <Text style={[fontStyles.txtSubError, { marginTop: -4, marginLeft: 24 }]}>Không thể hoàn trả cọc cùng vào ngày nộp cọc </Text>
                        }
                    </>
                )}
            </Stack>
        </Stack>
    );
})


const styles = StyleSheet.create({
    container: {
        flex: 1,
        backgroundColor: "#fff",
        width: '100%',
        height: '100%',
    },
    header: {
        height: 36,
        flexDirection: 'row',
        alignItems: 'center',
        width: '100%',
        paddingHorizontal: 12,
        backgroundColor: '#fff',
        justifyContent: 'space-between'
    },
    viewMenu: {
        flexDirection: 'row',
        alignItems: 'center',
    },
    btnMenu: {
    },
    txtMenu: {
        fontWeight: '500',
        fontFamily: Fonts.family.SFProDisplay,
        marginHorizontal: 8,
    },
    viewPromo: {
        flexDirection: 'row',
        alignItems: 'center',
        height: 40,
        justifyContent: 'space-between',
        // borderBottomColor: Colors.border.Gray,
        // borderBottomWidth: 1,
        paddingHorizontal: 12,
    },
    txtPromo: {
        fontFamily: Fonts.family.SFProDisplay,
        fontSize: Fonts.size.Small,
        fontWeight: '500',
    },
    txtPromo2: {
        fontFamily: Fonts.family.SFProDisplay,
        fontSize: Fonts.size.Small,
        fontWeight: '500',
        color: Colors.neutral[2]
    },
    iconPromo: {
        color: Colors.neutral[2],
        marginLeft: 8,
    },
    txtSubPrice: {
        fontFamily: Fonts.family.SFProDisplay,
        color: Colors.neutral[2]
    },
    txtPrice: {
        fontFamily: Fonts.family.SFProDisplay,
        fontWeight: '500',
        color: Colors.neutral[1]
    },
    txtPriceNumber: {
        fontFamily: Fonts.family.SFProDisplay,
        fontWeight: '500',
        color: Colors.semantic[1],
        fontSize: Fonts.size.Large
    },
    txtTitle: {
        fontWeight: '500',
        fontFamily: Fonts.family.SFProDisplay,
    },
    txtSub: {
        fontFamily: Fonts.family.SFProDisplay,
        color: Colors.neutral[2],
    },
    btnSelect: {
        flexDirection: 'row',
        alignItems: 'center',
    },
    selectDate: {
        borderWidth: 0,
        borderBottomWidth: 1,
        paddingTop: 0,
        paddingBottom: 0,
        backgroundColor: 'transparent'
    },
    btnDeposit: {
        flexDirection: 'row',
        alignItems: 'center',
        height: 28,
        // paddingHorizontal: 12,
        justifyContent: 'space-between',
        backgroundColor: Colors.primary[3]
    },
    btnAddRemove: {
        borderRadius: 4,
        width: 20,
        height: 20,
        justifyContent: 'center',
        alignItems: 'center',
        borderWidth: 1,
        color: Colors.neutral[2],
    }
});
