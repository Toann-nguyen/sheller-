import { Colors, Fonts, fontStyles } from "app-assets";
import { currencyFormat, currencyFormatToInt } from "app-common";
import { DatePickerCustom } from "app-component";
import { CreateBillWithOrderNoPayProvider } from "core-modules";
import { OPTION_BACKDEPOSIT, OPTION_TIME_PAYMENT_DEPOSIT } from "core-server";
import { observer } from 'mobx-react';
import moment from "moment";
import { Input, Stack } from "native-base";
import * as React from 'react';
import { LayoutAnimation, Platform, StyleSheet, Text, TouchableOpacity, View } from "react-native";
import Icon from "react-native-vector-icons/Ionicons";
import { OrderStore } from "../../../mobx-store/stores/OrderStore";

import { CURRENCY_MONEY, hitSlop } from "core-assets";
const dataBackDeposit = [
    {
        type: OPTION_BACKDEPOSIT.END,
        name: 'Cùng kỳ thanh toán cuối',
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
        name: 'Nộp cọc cùng kỳ thanh toán đầu',
    },
    {
        type: OPTION_TIME_PAYMENT_DEPOSIT.DAY,
        name: 'Nộp cọc ngày',
    },
]


interface IProps {
    orderStore: OrderStore | CreateBillWithOrderNoPayProvider;
    total_payment_price: number;
}
export const CaculatorPaymentDeposit = observer(({ orderStore, total_payment_price }: IProps) => {
    const [showDeposit, setShowDeposit] = React.useState(false);

    React.useEffect(() => {
        if (orderStore?.option_deposit!.data_deposit.length === 0 || orderStore?.option_deposit!.data_deposit.find(x => x.price === 0)) {
            orderStore!.option_deposit!.total_pay = 2
            buildDataDeposit();
        }
    }, [])

    React.useEffect(() => {
        buildDataDeposit();
    }, [orderStore?.shipping_fee_in_separate_bill])

    React.useEffect(() => {
        setShowDeposit(true)
    }, [orderStore.option_deposit?.is_deposit])

    React.useEffect(() => {
        if (orderStore.option_deposit!.data_deposit.length === 0 || orderStore.option_deposit!.data_deposit.find(x => x.price === 0)) {
            orderStore.option_deposit!.total_pay = 2
            buildDataDeposit();
        }
    }, [])

    const onChangePriceDiscount = (value) => {
        LayoutAnimation.easeInEaseOut();
        let newValue = currencyFormatToInt(value);
        if (newValue > total_payment_price)
            orderStore.option_deposit!.deposit_money = Number(total_payment_price);
        else {
            orderStore.option_deposit!.deposit_money = Number(currencyFormatToInt(value))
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
                day: orderStore.option_deposit!.data_deposit[0].day,
            }
        }
        // buildDataDeposit();
    }

    const onSelectTimeOptionPaymentDeposit = (item: OPTION_TIME_PAYMENT_DEPOSIT) => {
        LayoutAnimation.easeInEaseOut();
        if (item === OPTION_TIME_PAYMENT_DEPOSIT.DAY)
            orderStore.option_deposit!.deposit_money_option = {
                day: undefined,
                type: item,
            }

        else if (item === OPTION_TIME_PAYMENT_DEPOSIT.FIRST_DEPOSIT) {
            orderStore.option_deposit!.deposit_money_option = {
                day: orderStore.option_deposit!.data_deposit[0].day,
                type: item,
            }
        } else {
            orderStore.option_deposit!.deposit_money_option = {
                type: item,
                day: moment().valueOf(),
            }
        }
    }


    const buildDataDeposit = () => {
        orderStore!.option_deposit!.data_deposit = [];
        let totalPriceTemp = total_payment_price;
        let priceItem = 0;
        let lastPrice = 0;
        if (String(totalPriceTemp).length >= 6) {
            // if (totalPriceTemp % orderStore?.option_deposit!.total_pay !== 0) {
            let priceTemp = Math.round(totalPriceTemp / 1000000)
            let priceMod: any = priceTemp / orderStore!.option_deposit!.total_pay;
            priceItem = priceMod.toFixed(1) * 1000000;
            lastPrice = totalPriceTemp - (priceItem * (orderStore!.option_deposit!.total_pay - 1));
            // } else {
            //     priceItem = totalPriceTemp / orderStore?.option_deposit!.total_pay;
            //     lastPrice = priceItem;
            // }
        }
        for (let index = 0; index < orderStore!.option_deposit!.total_pay; index++) {
            let depositDay;
            if (index === orderStore!.option_deposit!.total_pay - 1)
                depositDay = {
                    day: moment().add('month', index).valueOf(),
                    price: lastPrice,
                }
            else
                depositDay = {
                    day: moment().add('month', index).valueOf(),
                    price: priceItem,
                }
            orderStore!.option_deposit!.data_deposit = [...orderStore!.option_deposit!.data_deposit, depositDay]
        }
    }

    const onSelectDeposit = (value) => {
        LayoutAnimation.easeInEaseOut();
        if (!value) {
            orderStore!.option_deposit!.deposit_money = 0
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
        }
        setShowDeposit(value)
        buildDataDeposit();
    }

    const onChangePriceDepositItem = (item, value, index) => {
        let total_amount = 0;
        orderStore?.option_deposit!.data_deposit.forEach((element, i) => {
            if (index !== i)
                total_amount += Number(element.price)
        });
        let free_amount = total_payment_price - total_amount;
        let price = currencyFormatToInt(value)
        if (free_amount < price)
            item.price = Number(free_amount);
        else {
            item.price = Number(price);
        }
    }

    const onSelectDateDeposit = (value) => {
        orderStore!.option_deposit!.deposit_money_option!.day = value.valueOf();
        if (orderStore?.option_deposit?.back_deposit.type === OPTION_BACKDEPOSIT.DAY
            && moment(orderStore?.option_deposit?.back_deposit.day).format('DDMMYYYY') === moment(orderStore?.option_deposit!.deposit_money_option!.day).format('DDMMYYYY')) {
            orderStore!.option_deposit!.back_deposit.day = undefined;
        }
        if (moment(orderStore?.option_deposit!.deposit_money_option!.day).format('DDMMYYYY') === moment(orderStore?.option_deposit!.data_deposit[0]!.day).format('DDMMYYYY')) {
            orderStore!.option_deposit!.deposit_money_option.type = OPTION_TIME_PAYMENT_DEPOSIT.FIRST_DEPOSIT;
        }
    }

    const onSelectDate = (item, index, date) => {
        item.day = date.valueOf();
        for (let i = index + 1; i < orderStore!.option_deposit!.total_pay; i++) {
            if (i > 0 && orderStore!.option_deposit!.data_deposit[i].day < orderStore!.option_deposit!.data_deposit[i - 1].day) {
                orderStore!.option_deposit!.data_deposit[i].day = moment(item.day).add('month', i).valueOf()
            }
        }
        if (orderStore?.option_deposit!.is_deposit) {
            if (index === 0) {
                if (orderStore?.option_deposit!.deposit_money_option.type === OPTION_TIME_PAYMENT_DEPOSIT.FIRST_DEPOSIT) {
                    orderStore!.option_deposit!.deposit_money_option.day = date.valueOf();
                }
                if (moment(orderStore?.option_deposit!.deposit_money_option.day).format('DDMMYYYY') === moment(date).format('DDMMYYYY')) {
                    orderStore!.option_deposit!.deposit_money_option.type = OPTION_TIME_PAYMENT_DEPOSIT.FIRST_DEPOSIT
                }
            }
            if (index + 1 === orderStore?.option_deposit!.total_pay && orderStore?.option_deposit!.back_deposit.type === OPTION_BACKDEPOSIT.END) {
                orderStore!.option_deposit!.deposit_money_option.day = date.valueOf();

            }
        }
    }

    const renderSelectDateBackDeposit = () => {
        let minimumDate = new Date(moment(orderStore?.option_deposit!.deposit_money_option!.day).add('day', 1).valueOf())
        let dateSelect: any = undefined;
        if (orderStore?.option_deposit?.back_deposit.day) {
            dateSelect = moment(orderStore?.option_deposit?.back_deposit.day);
        } else {
            dateSelect = minimumDate;
        }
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
        if (moment(orderStore?.option_deposit!.back_deposit!.day).format('DDMMYYYY') === moment(orderStore?.option_deposit!.data_deposit[orderStore?.option_deposit!.total_pay - 1]!.day).format('DDMMYYYY')) {
            orderStore!.option_deposit!.back_deposit.type = OPTION_BACKDEPOSIT.END;
        }
    }

    const renderItemDeposit = (item, index) => {
        let debt_amount = 0;
        orderStore?.option_deposit!.data_deposit.forEach((element, i) => {
            if (index > i) {
                debt_amount += Number(element.price)
            }
        });
        debt_amount = total_payment_price - debt_amount;
        debt_amount = debt_amount - Number(item.price);

        let minimumDate = new Date();
        if (index > 0) {
            let prevDate = orderStore?.option_deposit!.data_deposit[index - 1].day
            minimumDate = new Date(Number(prevDate) + 86400000);
        }
        return <Stack key={index}>
            <Stack flexDirection={"row"} alignItems="center" justifyContent={"space-between"}>
                <Stack flexDirection={"row"} alignItems="center">
                    <Text style={styles.txtSubPrice}>Kỳ {index + 1}:</Text>
                    <DatePickerCustom
                        date={moment(item.day)}
                        onChangeDate={(date) => {
                            onSelectDate(item, index, date)
                        }}
                        minimumDate={minimumDate}
                        style={styles.selectDate}
                        mode="date"
                        format="DD/MM/YYYY"
                    />
                </Stack>
                <Stack flexDirection={"row"} alignItems="center" >
                    <Input placeholder=""
                        borderColor={item.price > 0 ? 'gray.300' : "red.500"}
                        variant={'underlined'}
                        width={100}
                        onChangeText={(value) => onChangePriceDepositItem(item, value, index)}
                        value={currencyFormat(item.price)}
                        textAlign="right"
                        keyboardType="number-pad"
                        style={{ fontSize: 14, fontFamily: Fonts.family.SFProDisplay }}
                        margin={0}
                        padding={Platform.OS === 'android' ? 0 : 1}
                        paddingLeft={2}
                        paddingRight={2}
                    />
                    <Text style={styles.txtSubPrice}>{CURRENCY_MONEY.VND}</Text>
                </Stack>
            </Stack>
        </Stack >
    }

    return (
        <Stack space={3}>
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
                            {dataBackDeposit.map((item, index) =>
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
                <Stack flexDirection={"row"} alignItems="center">
                    <Text style={[fontStyles.title, { marginRight: 12 }]}>Số kỳ thanh toán:</Text>
                    <TouchableOpacity hitSlop={hitSlop}
                        onPress={() => {
                            LayoutAnimation.easeInEaseOut();
                            orderStore.option_deposit!.total_pay = orderStore.option_deposit!.total_pay - 1;
                            buildDataDeposit()
                        }}
                        disabled={orderStore.option_deposit!.total_pay === 2}
                        style={styles.btnAddRemove}>
                        <Icon name="remove" />
                    </TouchableOpacity>
                    <Text style={{ minWidth: 30, fontWeight: '500', paddingHorizontal: 8, textAlign: 'center', fontSize: 12, fontFamily: Fonts.family.SFProDisplay }}>
                        {orderStore?.option_deposit?.total_pay}
                    </Text>
                    <TouchableOpacity hitSlop={hitSlop}
                        onPress={() => {
                            LayoutAnimation.easeInEaseOut();
                            orderStore.option_deposit!.total_pay = orderStore.option_deposit!.total_pay + 1;
                            buildDataDeposit()
                        }}
                        disabled={orderStore.option_deposit!.total_pay === 8}
                        style={styles.btnAddRemove}>
                        <Icon name="add" />
                    </TouchableOpacity>
                </Stack>
                <Stack space={2} paddingLeft={3}>
                    {orderStore.option_deposit!.data_deposit.map((item, index) =>
                        renderItemDeposit(item, index)
                    )}
                </Stack>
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
        height: 24,
        backgroundColor: 'transparent'
    },
    btnDeposit: {
        flexDirection: 'row',
        alignItems: 'center',
        height: 28,
        paddingHorizontal: 12,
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
