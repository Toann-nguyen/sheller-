import { Colors, fontStyles } from "app-assets";
import { currencyFormat, currencyFormatToInt, DV_HEIGHT } from "app-common";
import { ButtonBase, DatePickerCustom, IconBase, RadioSelect } from "app-component";
import { useStores } from "app-store";
import { CURRENCY_MONEY, hitSlop } from "core-assets";
import { CreateBillProvider } from "core-modules";
import { ORDER_PAY_TYPE } from "core-server";
import { observer } from "mobx-react";
import moment from "moment";
import { Input, Stack, TextArea } from "native-base";
import * as React from 'react';
import { DeviceEventEmitter, Platform, Text, TouchableOpacity, View } from "react-native";
import { KeyboardAwareScrollView } from "react-native-keyboard-aware-scroll-view";
import ReactNativeModal from "react-native-modal";
import Icon from "react-native-vector-icons/Ionicons";
import { TypeCreateBill } from "../../../../core/src/models/order-model";
interface IProps {
    orderDetail: any
}
export const AddBills = React.forwardRef(({ orderDetail }: IProps, ref) => {
    const [openType, setOpenType] = React.useState<boolean>(false);
    const [isLoading, setLoading] = React.useState<boolean>(false);
    const [provider] = React.useState<CreateBillProvider>(new CreateBillProvider())
    const { uiStore } = useStores();
    const open = () => {
        setOpenType(true)
        provider.orderDetail = orderDetail;
        provider.bill = {
            amount: orderDetail.value_total - orderDetail.total_bill_amount,
            payment_date: moment().valueOf(),
            note: `Thanh toán cho đơn hàng #${orderDetail.code} phần còn thiếu (${currencyFormat(orderDetail.value_total - orderDetail.total_bill_amount)} ${CURRENCY_MONEY.VND})`
        }
    }

    const close = () => {
        setOpenType(false)
    }

    React.useImperativeHandle(ref, () => ({
        close,
        open,
    }))

    const onSubmit = async () => {
        setLoading(true);
        let res = await provider.onSubmit();
        setLoading(false);
        if (res) {
            DeviceEventEmitter.emit('refreshDetailOrder');
            close();
            uiStore.showMessage(customMessage, true, 5000)
        }

    }

    const customMessage = () => {
        return <Stack backgroundColor={"rgba(0,0,0,0.6)"} borderRadius={1} style={{ width: '100%' }}>
            <Stack alignItems={"center"} p={3} pb={1}>
                <Icon name="checkmark-circle-sharp" size={30} color="#fff" />
                <Text style={fontStyles.txtWhiteLarge}>Bạn vừa thêm phiếu thu thành công!</Text>
            </Stack>
            <Stack>
                {provider.resBills.map((item, index) =>
                    <Stack key={index} flexDirection="row" alignItems={'center'} marginTop={2} padding={3} backgroundColor={"rgba(0,0,0,0.6)"}>
                        <Stack alignItems="center" justifyContent={'center'} marginRight={3}>
                            <IconBase name="bill-outline" size={24} color="#fff" />
                            <Text style={fontStyles.txtWhiteSub}>{moment(item.payment_date).format('DD/MM/YYYY')}</Text>
                            {moment(item.payment_date).format('DD/MM/YYYY') === moment().format('DD/MM/YYYY') &&
                                <Text style={fontStyles.txtWhiteSub}>(Hôm nay)</Text>
                            }

                        </Stack>
                        <Stack flex={1}>
                            <Stack flexDirection={"row"} justifyContent="space-between" alignItems={"center"}>
                                <View>
                                    <Text style={fontStyles.txtWhite}>{item.code}</Text>
                                    <Text style={fontStyles.txtWhiteSub}>{item.status === 2 ? item.confirmation_status_title : item.status_title}</Text>
                                </View>
                                <Text style={fontStyles.txtWhiteLarge}>{currencyFormat(item.amount)} {CURRENCY_MONEY.VND}</Text>
                            </Stack>
                            <Text style={fontStyles.txtWhiteSub}>{item.title}</Text>
                        </Stack>
                    </Stack>
                )}
            </Stack>
        </Stack>
    }

    const onSelectType = (type) => {
        provider.type = type;
        if (type === TypeCreateBill.MULTI)
            buildMultiBill()
    }

    const buildMultiBill = () => {
        provider.bills = [];
        let totalPriceTemp = orderDetail.value_total - orderDetail.total_bill_amount;
        let tong_tien_phan_trieu = Math.round(totalPriceTemp / 100000)
        let so_tien_chia_tong_bill = tong_tien_phan_trieu / provider.totalMultiBill;
        let so_tien_lan_cuoi = totalPriceTemp - (so_tien_chia_tong_bill * 100000 * (provider.totalMultiBill - 1));
        let priceItem = so_tien_chia_tong_bill * 100000;
        let lastPrice = so_tien_lan_cuoi;
        for (let index = 0; index < provider.totalMultiBill; index++) {
            let bill;
            if (index === provider.totalMultiBill - 1)
                bill = {
                    payment_date: moment().add('month', index).valueOf(),
                    amount: lastPrice,
                    note: `Thanh toán cho đơn hàng #${orderDetail.code} phần còn thiếu lần ${index + 1} (${currencyFormat(lastPrice)} ${CURRENCY_MONEY.VND})`
                }
            else
                bill = {
                    payment_date: moment().add('month', index).valueOf(),
                    amount: priceItem,
                    note: `Thanh toán cho đơn hàng #${orderDetail.code} phần còn thiếu lần ${index + 1} (${currencyFormat(priceItem)} ${CURRENCY_MONEY.VND})`
                }

            provider.bills = [...provider.bills, bill]
        }
    }

    let titlePayment = '';
    if (orderDetail?.pay_type === 'PAY_OFF')
        titlePayment = 'Đơn hàng một kỳ thanh toán hết'
    if (orderDetail?.pay_type === ORDER_PAY_TYPE.MULTIPLE)
        titlePayment = 'Đơn hàng thanh toán nhiều kỳ'


    const onAddBill = () => {
        provider.totalMultiBill += 1;
        buildMultiBill();
    }

    const onRemove = () => {
        provider.totalMultiBill -= 1;
        buildMultiBill();
    }

    const renderItemBill = (item, index) => {
        let minimumDate = new Date();
        if (index > 0) {
            let prevDate = provider.bills[index - 1].payment_date
            minimumDate = new Date(Number(prevDate) + 86400000);
        }
        return <Stack key={index} backgroundColor={Colors.primary[2]} mb={2}>
            <Stack backgroundColor={Colors.primary[3]} paddingX={3} py={1} flexDirection="row" justifyContent={"space-between"}>
                <Text style={fontStyles.titleLarge}>#Phiếu thu {index + 1}</Text>
                {provider.totalMultiBill > 2 &&
                    <TouchableOpacity hitSlop={hitSlop} onPress={() => onRemove()}>
                        <Icon name="trash" size={16} />
                    </TouchableOpacity>
                }

            </Stack>
            <Stack p={3}>
                <Stack mb={1} flexDirection={"row"} alignItems="center">
                    <Text style={fontStyles.txtNormal}>Số tiền thanh toán:</Text>
                    <Input
                        margin={0}
                        fontSize={14}
                        padding={Platform.OS === 'android' ? 0 : 1}
                        paddingLeft={2}
                        paddingRight={2}
                        width={100}
                        textAlign="right"
                        variant={'underlined'}
                        underlineColorAndroid="transparent"
                        keyboardType="number-pad"
                        value={currencyFormat(item.amount)}
                        onChangeText={(value) => item.amount = currencyFormatToInt(value)}
                    />
                    <Text style={fontStyles.txtNormal}>{CURRENCY_MONEY.VND}</Text>
                </Stack>
                <Stack mb={2} flexDirection={"row"} alignItems="center">
                    <Text style={fontStyles.txtNormal}>Hạn thanh toán: </Text>
                    <DatePickerCustom date={moment(item.payment_date)}
                        onChangeDate={(value) => item.payment_date = value.valueOf()}
                        format="DD/MM/YYYY"
                        style={{ borderWidth: 0, borderBottomWidth: 1, paddingBottom: 0, backgroundColor: 'transparent' }}
                        textStyle={fontStyles.txtNormal}
                        minimumDate={minimumDate}
                    />
                </Stack>
                <Stack space={1}>
                    <Text style={fontStyles.txtNormal}>Nội dung: </Text>
                    <TextArea
                        autoCompleteType={null}
                        value={item.note}
                        onChangeText={(value) => item.note = value}
                    />
                </Stack>
            </Stack>
        </Stack>
    }

    return (
        <ReactNativeModal
            animationIn="slideInUp"
            animationOut="slideOutDown"
            style={{ padding: 0, margin: 0, justifyContent: 'flex-end', alignItems: 'flex-end' }}
            isVisible={openType}
            onBackdropPress={() => close()}
            onBackButtonPress={() => close()}>
            <View style={{ width: "100%", height: DV_HEIGHT * 0.9, backgroundColor: '#fff', borderTopRightRadius: 16, borderTopLeftRadius: 16 }}>
                <Stack p={3} flexDirection={'row'} alignItems="center" justifyContent={"space-between"}>
                    <View style={{ width: 25 }} >
                        <TouchableOpacity onPress={() => close()} hitSlop={hitSlop}>
                            <Icon name="close" size={20} />
                        </TouchableOpacity>
                    </View>
                    <Text style={fontStyles.titleLarge}>Tạo phiếu thu</Text>
                    <View style={{ width: 25 }} ></View>
                </Stack>
                <KeyboardAwareScrollView showsVerticalScrollIndicator={false} bounces={false} contentContainerStyle={{ paddingBottom: 150 }}>
                    <Stack px={3} space={2}>
                        <Text style={fontStyles.txtNeutral2Large}>Đơn hàng: <Text style={fontStyles.titleLarge}>{orderDetail.code}</Text></Text>
                        <Text style={fontStyles.txtNeutral2}>{titlePayment}</Text>
                        <Text style={fontStyles.txtNeutral2}>Ngày đặt hàng: {moment(orderDetail.created_at, 'DD/MM/YYYY HH:mm:ss').format('HH:MM DD/MM/YYYY')}</Text>
                    </Stack>
                    <Stack marginY={2} padding={3} backgroundColor={Colors.semantic[7]}>
                        <Text style={fontStyles.txtNormal}>Đơn hàng này (#{orderDetail.code}) còn số tiền chưa được lập phiếu thu: <Text style={fontStyles.title}>{currencyFormat(orderDetail.value_total - orderDetail.total_bill_amount)} {CURRENCY_MONEY.VND}</Text></Text>
                    </Stack>
                    <Stack paddingX={3} space={3}>
                        <Text>Được lập thành:</Text>
                        <Stack flexDirection={"row"}>
                            <RadioSelect label="Một phiếu thu"
                                onPress={() => onSelectType(TypeCreateBill.SINGLE)}
                                isChecked={provider.type === TypeCreateBill.SINGLE} />
                            <View style={{ width: 40 }} />
                            <RadioSelect label="Nhiều phiếu thu"
                                onPress={() => onSelectType(TypeCreateBill.MULTI)}
                                isChecked={provider.type === TypeCreateBill.MULTI}
                            />
                        </Stack>
                        {provider.type === TypeCreateBill.SINGLE &&
                            <Stack>
                                <Stack mb={1} flexDirection={"row"} alignItems="center">
                                    <Text style={fontStyles.txtNormal}>Số tiền thanh toán cho kỳ này: {currencyFormat(provider.bill.amount)} {CURRENCY_MONEY.VND}</Text>

                                </Stack>
                                <Stack mb={2} flexDirection={"row"} alignItems="center">
                                    <Text style={fontStyles.txtNormal}>Hạn thanh toán: </Text>
                                    <DatePickerCustom date={moment(provider.bill.payment_date)}
                                        onChangeDate={(value) => provider.bill.payment_date = value.valueOf()}
                                        format="DD/MM/YYYY"
                                        style={{ borderWidth: 0, borderBottomWidth: 1, paddingBottom: 0, }}
                                        textStyle={fontStyles.txtNormal}
                                    />
                                </Stack>
                                <Stack space={1}>
                                    <Text style={fontStyles.txtNormal}>Nội dung: </Text>
                                    <TextArea
                                        autoCompleteType={null}
                                        value={provider.bill.note}
                                        onChangeText={(value) => provider.bill.note = value}
                                    />
                                </Stack>
                            </Stack>
                        }
                    </Stack>
                    {provider.type === TypeCreateBill.MULTI &&
                        <Stack mt={3}>
                            {provider.bills.map((item, index) =>
                                renderItemBill(item, index)
                            )}
                            <TouchableOpacity

                                onPress={onAddBill}
                                style={{ flexDirection: 'row', margin: 12, alignItems: 'center' }}>
                                <Icon name="add-circle-outline" size={12} color={Colors.primary[1]} style={{ marginRight: 4 }} />
                                <Text style={fontStyles.primarySmall}>Thêm phiếu</Text>
                            </TouchableOpacity>
                        </Stack>
                    }
                </KeyboardAwareScrollView>
                <Stack position={"absolute"} bottom={0} left={0} right={0} p={3} paddingBottom={5} shadow={3} backgroundColor="#fff">
                    <ButtonBase
                        disabled={isLoading}
                        template="PRIMARY"
                        label="Tạo phiếu"
                        onPress={onSubmit}
                    />
                </Stack>
            </View>
        </ReactNativeModal >
    );
})

export const ModalAddBills = observer(AddBills);
