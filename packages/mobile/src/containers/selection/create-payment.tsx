import { Colors } from "app-assets";
import { currencyFormat } from "app-common";
import { Default } from "app-component";
import { CURRENCY_MONEY } from "core-assets";
import { CreatePaymentOrderProvider } from "core-modules";
import { cacheService } from "core-service";
import { observer } from "mobx-react";
import moment from "moment";
import { Checkbox, Input, Radio, Stack } from "native-base";
import React, { useState } from "react";
import { Alert, ScrollView, Text, TouchableOpacity, View } from "react-native";
import { uiService } from "../../services/UIService";
import { SelectOrderUC } from "./select-order";
export class CreatePaymentOrderUC {
    constructor(private id: string) {

    }
    async process() {
        const response = uiService.showModal((resolve, reject) =>
            <CreatePaymentContainer
                resolve={resolve}
                id={this.id}
            />);
        return response;
    }
}

const CreatePaymentContainer = observer(({ resolve, id }: IProps) => {
    return <CreatePayment
        resolve={resolve}
        id={id}
    />
})

interface IProps {
    resolve: (item: any) => void;
    id: string;
}
const CreatePayment = observer(({ resolve, id }: IProps) => {
    const [, forceUpdate] = React.useReducer(x => x + 1, 0);
    const [provider] = useState(new CreatePaymentOrderProvider())
    const onSelectOrder = async () => {
        const uc = new SelectOrderUC(id)
        const res = await uc.process();
        if (res) {
            provider.orders = res;
            let amount = provider.orders.value_total - provider.orders.total_bill_done_amount;
            provider.amount = amount > 0 ? amount : 0
            // forceUpdate()
        }
    }

    const onValidate = () => {
        if (!provider.orders) {
            Alert.alert('Thông báo', 'Vui lòng chọn đơn hàng');
            return false;
        }
        if (provider.amount === 0) {
            Alert.alert('Thông báo', 'Nhập số tiền thu lần này');
            return false;
        }
        if (!provider.payment_method_id) {
            Alert.alert('Thông báo', 'Vui lòng chọn tài khoản thanh toán');
            return false;
        }
        if (!provider.money_account_id) {
            Alert.alert('Thông báo', 'Vui lòng chọn tài khoản thanh toán');
            return false;
        }
        return true;
    }

    const onSubmit = async () => {
        if (!onValidate()) return;
        const res = await provider.onSubmit();
        if (res)
            resolve(true)
    }

    return (
        <View style={{ flex: 1, backgroundColor: 'white', position: 'absolute', zIndex: 1, width: '100%', height: '100%' }}>
            <View style={{ flex: 1, backgroundColor: '#fff' }} >
                <Default title="Thanh toán đơn hàng" leftButton onPressLeft={() => { resolve(undefined) }} />
                <ScrollView contentContainerStyle={{ padding: 16 }}>
                    <Stack space={4}>
                        <Stack>
                            <Text>Ngày lập phiếu: {moment().format('DD/MM/YYYY')}</Text>
                        </Stack>
                        <Stack flexDirection={'row'} alignItems="center">
                            <Text>Trạng thái phiếu thu:</Text>
                            <Radio.Group name="myRadioGroup" accessibilityLabel="favorite number" value={String(provider.status)}
                                onChange={value => {
                                    provider.status = Number(value)
                                }}>
                                <Stack flexDirection={'row'} paddingX={4} space={2}>
                                    <Radio value="1" my={1} size="sm">
                                        Chưa thu
                                    </Radio>
                                    <Radio value="2" my={1} size="sm" marginLeft={4}>
                                        Đã thu
                                    </Radio>
                                </Stack>
                            </Radio.Group>
                        </Stack>
                        <Stack>
                            <View style={{ flexDirection: 'row', alignItems: 'center' }}>
                                <Text>Đơn hàng: </Text>
                                {provider.orders &&
                                    <TouchableOpacity onPress={onSelectOrder}><Text style={{ color: Colors.text.Blue }}>Chọn lại</Text></TouchableOpacity>
                                }
                            </View>
                            {!provider.orders &&
                                <TouchableOpacity onPress={onSelectOrder} style={{ paddingHorizontal: 16, paddingVertical: 8, backgroundColor: Colors.background.Gray }}>
                                    <Text>{provider.orders ? "Chọn lại" : "Chọn đơn hàng"}</Text>
                                </TouchableOpacity>
                            }
                            {provider.orders &&
                                <ScrollView showsVerticalScrollIndicator={false} style={{ maxHeight: 200, marginTop: 16 }}>
                                    <ScrollView horizontal={true} showsHorizontalScrollIndicator={false}>
                                        <View style={{ flexDirection: 'column' }}>
                                            <View style={{ flexDirection: 'row', backgroundColor: Colors.background.Gray, paddingVertical: 4, paddingHorizontal: 4, }}>
                                                <Text style={{ width: 50 }}>STT</Text>
                                                <View style={{ width: 250 }}>
                                                    <Text >Sản phẩm/Dịch vụ</Text>
                                                </View>
                                                <Text style={{ width: 120, textAlign: 'right' }}>Giá niêm yết</Text>
                                                <Text style={{ width: 120, textAlign: 'right' }}>Giá bán</Text>
                                                <Text style={{ width: 100, textAlign: 'right' }}>Số lượng</Text>
                                                <Text style={{ width: 120, textAlign: 'right' }}>Thành tiền</Text>
                                            </View>

                                            {provider.orders.sales_order_items.map((item, index) =>
                                                <View style={{ flexDirection: 'row', alignItems: 'center', paddingHorizontal: 4, }} key={index}>
                                                    <Text style={{ width: 50, fontSize: 12, textAlign: 'center' }}>{index + 1}</Text>
                                                    <View style={{ width: 250 }}>
                                                        <Text style={{ fontSize: 12 }}>{item.name}</Text>
                                                        <Text style={{ fontSize: 10 }}>SKU:{item.sku}</Text>
                                                    </View>
                                                    <Text style={{ width: 120, fontSize: 12, textAlign: 'right' }}>{currencyFormat(parseFloat(item.price))} {CURRENCY_MONEY.VND}</Text>
                                                    <Text style={{ width: 120, fontSize: 12, textAlign: 'right' }}>{currencyFormat(parseFloat(item.real_price))} {CURRENCY_MONEY.VND}</Text>
                                                    <Text style={{ width: 100, fontSize: 12, textAlign: 'right' }}>{item.qty_ordered}</Text>
                                                    <Text style={{ width: 120, fontSize: 12, textAlign: 'right' }}>{currencyFormat(Number(item.qty_ordered) * parseFloat(item.real_price))} {CURRENCY_MONEY.VND}</Text>
                                                </View>
                                            )}
                                        </View>
                                    </ScrollView>
                                </ScrollView>
                            }
                            {provider.orders &&
                                <>
                                    <View style={{ flexDirection: 'row', marginTop: 8, alignItems: 'center', justifyContent: 'space-between' }}>
                                        <Text>Tổng: </Text>
                                        <Text>{currencyFormat(provider.orders.grand_total)} {CURRENCY_MONEY.VND}</Text>
                                    </View>
                                    <View style={{ flexDirection: 'row', marginTop: 8, alignItems: 'center', justifyContent: 'space-between' }}>
                                        <Text>Giảm giá trực tiếp: </Text>
                                        <Text>{currencyFormat(provider.orders.discount_amount)} {CURRENCY_MONEY.VND}</Text>
                                    </View>
                                    <View style={{ flexDirection: 'row', marginTop: 8, alignItems: 'center', justifyContent: 'space-between' }}>
                                        <Text style={{ fontSize: 18, fontWeight: '600' }}>Tổng tiền: </Text>
                                        <Text style={{ fontSize: 18, fontWeight: '600' }}>{currencyFormat(provider.orders.grand_total)} {CURRENCY_MONEY.VND}</Text>
                                    </View>
                                </>
                            }
                            {provider.orders &&
                                <>
                                    <View style={{ flexDirection: 'row', marginTop: 8, alignItems: 'center' }}>
                                        <Text>Tổng số tiền đã thanh toán: </Text>
                                        <Text>{currencyFormat(provider.orders.total_bill_done_amount)} {CURRENCY_MONEY.VND}</Text>
                                    </View>
                                    <View style={{ flexDirection: 'row', marginTop: 8, alignItems: 'center' }}>
                                        <Text>Tổng số tiền chờ thanh toán: </Text>
                                        <Text>{(provider.orders.total_bill_amount - provider.orders.total_bill_done_amount) > 0 ? currencyFormat(provider.orders.total_bill_amount - provider.orders.total_bill_done_amount) : "0"} {CURRENCY_MONEY.VND}</Text>
                                    </View>
                                    <View style={{ flexDirection: 'row', marginTop: 8, alignItems: 'center' }}>
                                        <Text>Tổng số tiền cần thanh toán: </Text>
                                        <Text>{provider.orders.value_total - provider.orders.total_bill_done_amount > 0 ? currencyFormat(provider.orders.value_total - provider.orders.total_bill_done_amount) : "0"} {CURRENCY_MONEY.VND}</Text>
                                    </View>
                                </>
                            }
                        </Stack>
                        <Stack>
                            <Text>Số tiền thu lần này:</Text>
                            <Input keyboardType="number-pad"
                                isDisabled={!provider.orders}
                                placeholder="Nhập số tiền cần thu"
                                borderColor={provider.amount === 0 ? 'red' : 'gray.500'}
                                onChangeText={(value) => {
                                    if (Number(value) <= provider.orders.value_total - provider.orders.total_bill_done_amount)
                                        provider.amount = Number(value)
                                    else {
                                        provider.amount = provider.orders.value_total - provider.orders.total_bill_done_amount
                                    }
                                    forceUpdate()
                                }}
                                value={String(provider.amount)}
                            />
                        </Stack>
                        <Stack space={2} paddingY={4}>
                            <Text style={{ fontSize: 16, fontWeight: '600' }}>Hình thức thanh toán</Text>
                            {cacheService.listPaymentMethods.map((item, i) =>
                                <View key={i}>
                                    <Checkbox value={item.id}
                                        isChecked={item.id === provider.payment_method_id}
                                        onChange={() => {
                                            provider.payment_method_id = item.id
                                            if (item.money_accounts.length > 0) {
                                                provider.money_account_id = item.money_accounts[0].id
                                            } else
                                                provider.money_account_id = undefined
                                            forceUpdate()
                                        }}
                                        color={Colors.background.Base}
                                        style={{ width: 15, height: 15 }}>
                                        <Text style={{ fontSize: 14 }}>
                                            {item.name}
                                        </Text>
                                    </Checkbox>
                                    {item.id === provider.payment_method_id &&
                                        <>
                                            {item.money_accounts.length > 0 ?
                                                <Radio.Group defaultValue={String(provider.money_account_id)}
                                                    onChange={(value) => provider.money_account_id = Number(value)}
                                                    name="exampleGroup" accessibilityLabel="select prize">
                                                    <Stack space={2} marginY={1}>
                                                        {item.id === provider.payment_method_id && item.money_accounts.map((money) =>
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
                    </Stack>
                </ScrollView>
                <Stack space={4} w="full" padding={4}>
                    <TouchableOpacity onPress={onSubmit}
                        style={{ paddingHorizontal: 16, paddingVertical: 8, backgroundColor: Colors.background.Base, }}
                    >
                        <Text style={{ textAlign: 'center', color: '#fff' }}>Xác nhận</Text>
                    </TouchableOpacity>
                    <TouchableOpacity onPress={() => resolve(undefined)}
                        style={{ paddingHorizontal: 16, paddingVertical: 8, backgroundColor: Colors.background.GrayTab }}
                    >
                        <Text style={{ textAlign: 'center', color: '#fff' }}>Hủy bỏ</Text>
                    </TouchableOpacity>
                </Stack>
            </View>
        </View>
    )


})