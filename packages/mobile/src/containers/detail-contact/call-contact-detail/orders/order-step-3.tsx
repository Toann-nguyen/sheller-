import { Colors } from "app-assets";
import { currencyFormat } from "app-common";
import { DatePickerCustom } from "app-component";
import { CURRENCY_MONEY } from "core-assets";
import { CreateOrderProvider } from "core-modules";
import { ORDER_PAY_TYPE, ORDER_REFUND_TYPE } from "core-server";
import { cacheService } from "core-service";
import { observer } from 'mobx-react';
import moment from "moment";
import { Checkbox, Input, Radio, Stack } from "native-base";
import * as React from 'react';
import { StyleSheet, Text, View } from "react-native";
import { CaculatorDepositEndOffPay } from "./caculator-payment-deposit-end-off-pay";
import { CaculatorNotPay } from "./caculator-payment-not-pay";
interface IProps {
    provider: CreateOrderProvider;
}
export const OrderStep3 = observer(({ provider }: IProps) => {
    const [, forceUpdate] = React.useReducer(x => x + 1, 0);


    const onSelectDEPOSIT = () => {
        provider.deposit_config.total = 1;
        provider.order.deposit_meta_data = []
        provider.order.pay_type = ORDER_PAY_TYPE.MULTIPLE;
        provider.order_deposit.refund_type = ORDER_REFUND_TYPE.REFUND_DEPOSITS_WHEN_PAY_OFF;
        provider.order.order_deposit!.refund_type = ORDER_REFUND_TYPE.REFUND_DEPOSITS_WHEN_PAY_OFF;
        provider.order.order_deposit!.amount = (Number(provider.order.grand_total) - Number(provider.order.discount_amount)) / 2;
        provider.order_deposit.amount = (Number(provider.order.grand_total) - Number(provider.order.discount_amount)) / 2;
        provider.order_deposit.refund_at = moment().format('YYYY-MM-DD')
        provider.order.order_deposit!.refund_at = moment().format('YYYY-MM-DD')
        forceUpdate()
    }

    const onPriceDeposit = (value) => {
        provider.order_deposit.amount = value
        provider.order.order_deposit!.amount = value;
        forceUpdate();
    }

    const onSelectPayOption = (type) => {
        if (type === ORDER_PAY_TYPE.NO_PAY) {
            provider.order.order_deposit!.amount = 0;
            provider.order_deposit.amount = 0;
            provider.deposit_config.total = 1;
            provider.order.deposit_meta_data = []
            provider.order.pay_type = ORDER_PAY_TYPE.NO_PAY;
            provider.order_deposit.refund_type = ORDER_REFUND_TYPE.REFUND_DEPOSITS;
            provider.order.order_deposit!.refund_type = ORDER_REFUND_TYPE.REFUND_DEPOSITS;
            forceUpdate()
        }
    }

    return (
        <View>
            <Stack space={2} paddingY={4}>
                <Text style={{ fontSize: 16, fontWeight: '600' }}>Thông tin người mua hàng:</Text>
                <Checkbox value={ORDER_PAY_TYPE.NO_PAY}
                    isChecked={ORDER_PAY_TYPE.NO_PAY === provider.order.pay_type}
                    onChange={() => {
                        onSelectPayOption(ORDER_PAY_TYPE.NO_PAY)
                    }}
                    color={Colors.background.Base}
                    style={{ width: 15, height: 15 }}>
                    <Text style={{ fontSize: 14, fontWeight: '600' }}>
                        Chưa thanh toán
                    </Text>
                </Checkbox>
                {provider.order.pay_type === ORDER_PAY_TYPE.NO_PAY &&
                    <CaculatorNotPay provider={provider} />
                }
                <Checkbox value={ORDER_PAY_TYPE.MULTIPLE}
                    isChecked={ORDER_PAY_TYPE.MULTIPLE === provider.order.pay_type}
                    onChange={() => {
                        onSelectDEPOSIT()
                    }}
                    color={Colors.background.Base}
                    style={{ width: 15, height: 15 }}>
                    <Text style={{ fontSize: 14, fontWeight: '600' }}>
                        Cọc trước
                    </Text>
                </Checkbox>
                {provider.order.pay_type === ORDER_PAY_TYPE.MULTIPLE &&
                    <View style={{ marginBottom: 16, padding: 8 }}>
                        <Stack flexDirection={'row'} alignItems="center">
                            <Input w={'1/2'} keyboardType={'number-pad'} defaultValue={"0"}
                                onChangeText={onPriceDeposit}
                                value={String(provider.order_deposit.amount)}
                            />
                            <Text>{CURRENCY_MONEY.VND}</Text>
                        </Stack>
                        <Radio.Group name="exampleGroup" defaultValue={provider.order_deposit.refund_type}
                            onChange={(value: any) => {
                                provider.order.deposit_meta_data = []
                                provider.deposit_config.total = 1;
                            
                                provider.order_deposit.refund_type = value;
                                provider.order.order_deposit!.refund_type = value;
                             
                                forceUpdate();
                            }}
                            accessibilityLabel="pick a size">
                            <Stack>
                                <Radio value={ORDER_REFUND_TYPE.REFUND_DEPOSITS_WHEN_PAY_OFF} size="sm" my={1}>
                                    Hoàn trả cọc vào cuối kỳ thanh toán
                                </Radio>
                                <Radio value={ORDER_REFUND_TYPE.REFUND_DEPOSITS} size="sm" my={1}>
                                    Hoàn trả cọc
                                </Radio>
                            </Stack>
                        </Radio.Group>
                        {provider.order_deposit.refund_type === ORDER_REFUND_TYPE.REFUND_DEPOSITS &&
                            <Stack flexDirection={'row'} alignItems="center">
                                <Text style={{ marginRight: 8 }}>Ngày trả</Text>
                                <DatePickerCustom date={moment(provider.order_deposit.refund_at, 'YYYY-MM-DD')}
                                    onChangeDate={(date) => {
                                        provider.order_deposit.refund_at = date;
                                        provider.order.order_deposit!.refund_at = date;
                                        forceUpdate();
                                    }}
                                    mode="date"
                                    format="DD/MM/YYYY"
                                />
                            </Stack>
                        }

                        {provider.order_deposit.refund_type === ORDER_REFUND_TYPE.REFUND_DEPOSITS_WHEN_PAY_OFF &&
                            <CaculatorDepositEndOffPay provider={provider} />
                        }

                        {provider.order_deposit.refund_type === ORDER_REFUND_TYPE.REFUND_DEPOSITS &&
                            <CaculatorNotPay provider={provider} />
                        }


                    </View>
                }
                <Checkbox value={ORDER_PAY_TYPE.PAYOFF}
                    isChecked={ORDER_PAY_TYPE.PAYOFF === provider.order.pay_type}
                    onChange={() => {
                        provider.order.pay_type = ORDER_PAY_TYPE.PAYOFF
                        forceUpdate()
                    }}
                    color={Colors.background.Base}
                    style={{ width: 15, height: 15 }}>
                    <Text style={{ fontSize: 14, fontWeight: '600' }}>
                        Thanh toán hết ({currencyFormat(Number(provider.order.grand_total) - Number(provider.order.discount_amount))}) {CURRENCY_MONEY.VND}
                    </Text>
                </Checkbox>
            </Stack >
            <Stack space={2} paddingY={4}>
                <Text style={{ fontSize: 16, fontWeight: '600' }}>Hình thức thanh toán</Text>
                {cacheService.listPaymentMethods.map((item, i) =>
                    <View key={i}>
                        <Checkbox value={item.id}
                            isChecked={item.id === provider.order.payment_method_id}
                            onChange={() => {
                                provider.order.payment_method_id = item.id
                                provider.order.payment_method = item.name;
                                if (item.money_accounts.length > 0) {
                                    provider.order.money_account_id = item.money_accounts[0].id
                                } else
                                    provider.order.money_account_id = undefined
                                forceUpdate()
                            }}
                            color={Colors.background.Base}
                            style={{ width: 15, height: 15 }}>
                            <Text style={{ fontSize: 14 }}>
                                {item.name}
                            </Text>
                        </Checkbox>
                        {item.id === provider.order.payment_method_id &&
                            <>
                                {item.money_accounts.length > 0 ?
                                    <Radio.Group defaultValue={String(provider.order.money_account_id)}
                                        onChange={(value) => provider.order.money_account_id = Number(value)}
                                        name="exampleGroup" accessibilityLabel="select prize">
                                        <Stack space={2} marginY={1}>
                                            {item.id === provider.order.payment_method_id && item.money_accounts.map((money) =>
                                                <Radio value={String(money.id)} my={1} size={4} marginLeft={4}>
                                                    <View>
                                                        <Text style={{ fontSize: 12 }}>{money.owner}</Text>
                                                        <Text style={{ fontSize: 10 }}>{money.number}</Text>
                                                        <Text style={{ fontSize: 10 }}>{money.account_type.text}</Text>
                                                    </View>
                                                </Radio>
                                            )}
                                        </Stack>
                                    </Radio.Group>
                                    :
                                    <Text style={{ color: Colors.text.Red }}>Không có tài khoản thanh toán</Text>
                                }
                            </>
                        }
                    </View>
                )}
            </Stack>

        </View >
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