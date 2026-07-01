import { Colors } from "app-assets";
import { currencyFormat } from "app-common";
import { DatePickerCustom } from "app-component";
import { CURRENCY_MONEY, hitSlop } from "core-assets";
import { CreateOrderProvider } from "core-modules";
import { IOrderDepositMetaData, ORDER_PAY_TYPE } from "core-server";
import { observer } from 'mobx-react';
import moment from "moment";
import { Input, Stack } from "native-base";
import * as React from 'react';
import { StyleSheet, Text, TouchableOpacity, View } from "react-native";
import Icon from "react-native-vector-icons/Ionicons";
interface IProps {
    provider: CreateOrderProvider;
}
export const CaculatorNotPay = observer(({ provider }: IProps) => {
    const [, forceUpdate] = React.useReducer(x => x + 1, 0);
    React.useEffect(() => {
        if (provider.order.pay_type === ORDER_PAY_TYPE.NO_PAY) {
            let lst: any = [];
            for (let index = 0; index < provider.deposit_config.total; index++) {
                let item = new IOrderDepositMetaData();
                item.date = moment().add('day', index).format('YYYY-MM-DD');
                item.times = index + 1;
                item.price = index === 0 ? Number(provider.order.grand_total) - Number(provider.order.discount_amount) : 0;
                item.remainMoney = 0;
                lst.push(item)
            }
            provider.order.deposit_meta_data = lst;
            forceUpdate()
        }
        else {
            let lst: any = [];
            for (let index = 0; index < provider.deposit_config.total; index++) {
                let item = new IOrderDepositMetaData();
                item.date = moment().add('day', index).format('YYYY-MM-DD');
                item.times = index + 1;
                item.price = index === 0 ? Number(provider.order.grand_total) - Number(provider.order.discount_amount) : 0;
                item.remainMoney = index === 0 ? Number(provider.order.grand_total) - Number(provider.order.discount_amount) - item.price : 0;
                lst.push(item)
            }
            provider.order.deposit_meta_data = lst;
            forceUpdate()

        }

    }, [provider.deposit_config.total, provider.order.pay_type, provider.order_deposit.amount])


    const onChangePriceItem = (item, value) => {
        item.price = value;
        if (value > 0)
            provider.order.deposit_meta_data!.forEach(element => {
                if (element.times !== item.times) {
                    element.remainMoney = 0;
                }
                if (element.times! > item.times) {
                    element.price = 0;
                }
            });

        const total_price = provider.order.deposit_meta_data!.map(x => Number(x.price)).reduce((partialSum, a) => partialSum + a, 0);
        item.remainMoney = Number(provider.order.grand_total) - Number(provider.order.discount_amount) - total_price;
        if (item.remainMoney < 0) {
            item.remainMoney = 0;
            if (total_price! > Number(provider.order.grand_total) - Number(provider.order.discount_amount)) {
                item.price = 0
            }
            const total_max_price = provider.order.deposit_meta_data?.map(x => Number(x.price)).reduce((partialSum, a) => partialSum + a, 0);
            item.price = Number(provider.order.grand_total) - Number(provider.order.discount_amount) - total_max_price!;
        }
        forceUpdate()
    }

    return (
        <View>
            <Stack flexDirection="row" alignItems={'center'}>
                <Text style={{ fontWeight: '500' }}>Đơn hàng dự kiến sẽ được thanh toán trong </Text>
                <Input w={"10"} keyboardType={'number-pad'} value={String(provider.deposit_config.total)}
                    onChangeText={(value) => {
                        if (Number(value) > 4)
                            provider.deposit_config.total = 4
                        else
                            provider.deposit_config.total = Number(value)
                    }}
                    onBlur={() => {
                        if (!provider.deposit_config.total || Number(provider.deposit_config.total) === 0)
                            provider.deposit_config.total = 1
                    }}
                />
                <Text style={{ marginLeft: 4 }}>lần</Text>
            </Stack>
            {provider.order.deposit_meta_data?.map((item, index) =>
                <View key={index} style={{ marginBottom: 16 }}>
                    <Stack flexDirection="row" alignItems={'center'} justifyContent="space-between">
                        <Stack flexDirection="row" alignItems={'center'} >
                            <Text style={{ marginRight: 16 }}>Lần {item.times}:</Text>
                            <DatePickerCustom date={moment(item.date, 'YYYY-MM-DD')}
                                onChangeDate={(date) => {
                                    item.date = date.format('YYYY-MM-DD')
                                    forceUpdate();
                                }}
                                mode="date"
                                format="DD/MM/YYYY"
                            />
                        </Stack>
                        {provider.order.deposit_meta_data!.length > 1 &&
                            <TouchableOpacity onPress={() => {
                                provider.deposit_config.total -= 1;
                                forceUpdate()
                            }} hitSlop={hitSlop}>
                                <Icon name="trash" size={22} color="#999" />
                            </TouchableOpacity>
                        }
                    </Stack>
                    <Stack flexDirection={'row'} alignItems="center">
                        <Text>Số tiền phải thanh toán:</Text>
                        <Input w={"1/3"}
                            value={String(item.price)}
                            textAlign="right"
                            keyboardType="number-pad"
                            onChangeText={(value) => onChangePriceItem(item, value)}
                        />
                        <Text>{CURRENCY_MONEY.VND}</Text>
                    </Stack>
                    <Stack flexDirection={'row'} alignItems="center">
                        <Text>Số tiền còn nợ lại: {currencyFormat(String(item.remainMoney))} {CURRENCY_MONEY.VND}</Text>
                    </Stack>
                </View>
            )}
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