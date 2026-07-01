
import { Colors, Fonts, fontStyles } from "app-assets";
import { AlertAsync, currencyFormat, currencyFormatToInt } from "app-common";
import { DatePickerCustom, Default, Hr, RadioSelect } from "app-component";
import { useStores } from "app-store";
import { CURRENCY_MONEY } from "core-assets";
import { ContactModel } from "core-model";
import { AccountantConfirmBillModel, CONFIRMATION_STATUS, OrderAPI } from "core-server";
import { observer } from "mobx-react";
import moment from "moment";
import { Input, Row, Stack, Toast } from "native-base";
import * as React from 'react';
import { DeviceEventEmitter, Platform, ScrollView, Text, TouchableOpacity, View } from "react-native";
import styles from "./styles/detail-bill";
interface IProps {
    navigation: any;
    route: any;
}
export const AccountantConfirmScreen = observer(({ navigation, route }: IProps) => {
    const { uiStore } = useStores();
    const id = route.params.id;
    const orderId = route.params?.orderId;
    const [billDetail, setBillDetail] = React.useState<any>([]);
    const [orderDetail, setOrderDetail] = React.useState<any>([]);
    const [contact, setContact] = React.useState<ContactModel>();
    const [amount, setAmount] = React.useState<string>("0");
    const [paymentDate, setPaymentDate] = React.useState<moment.Moment>(moment());
    const [statusConfirm, setStatusConfirm] = React.useState<CONFIRMATION_STATUS>(CONFIRMATION_STATUS.CONFIRMATION_STATUS_DONE);

    React.useMemo(async () => {
        let res = await OrderAPI.detailOrders(orderId);
        setOrderDetail(res.Data.data)
    }, [orderId])

    const getData = async () => {
        uiStore.showLoading();
        let resBill = await OrderAPI.detailBill(id)
        if (resBill.Status) {
            setBillDetail(resBill.Data.data)
        }
        uiStore.hideLoading();
    }
    React.useMemo(async () => {
        getData();
    }, [id])

    const onPayment = async () => {
        let title;
        if (statusConfirm === CONFIRMATION_STATUS.CONFIRMATION_STATUS_DONE) {
            title = `đối soát phiếu thu với số tiền thu: ${currencyFormat(amount)} ${CURRENCY_MONEY.VND}, ngày thu: ${paymentDate.format('DD/MM/YYYY')}`;
        }
        if (statusConfirm === CONFIRMATION_STATUS.CONFIRMATION_STATUS_FAILED) {
            title = "đối soát thất bại phiếu thu này";
        }
        if (statusConfirm === CONFIRMATION_STATUS.CONFIRMATION_STATUS_NEED_CHECK) {
            title = `yêu cầu xác minh lại phiếu thu này`;
        }
        const choice = await AlertAsync(
            'Thông báo',
            `Bạn có chắc chắn ${title}`,
            [
                { text: 'Hủy bỏ', style: 'destructive', onPress: () => Promise.resolve('no') },
                { text: 'Đồng ý', style: 'cancel', onPress: () => 'yes' },
            ],
            {
                cancelable: true,
                onDismiss: () => 'no',
            },
        );

        if (choice === 'yes') {
            uiStore.showLoading();
            let param: AccountantConfirmBillModel = {
                confirmation_status: statusConfirm,
                real_amount_by_acc: Number(amount),
                payment_date_by_acc: paymentDate.format('YYYY/MM/DD'),
            }
            let res = await OrderAPI.accountantConfirmBill(id, param);
            uiStore.hideLoading();
            if (res.Status) {
                Toast.show({ title: "Xác nhận thành công", placement: "top", backgroundColor: Colors.primary[1], duration: 3000 })
                DeviceEventEmitter.emit('refreshDetailBill')
                navigation.goBack();
            } else {
                Toast.show({ title: res.Message, placement: "top", backgroundColor: Colors.primary[1], duration: 1500 })
            }
        }

    }
    const onChangeAmount = (value) => {
        let price = currencyFormatToInt(value)
        setAmount(price)
    }


    return (
        <View style={styles.container}>
            <Default leftButton title={"Đối soát phiếu thu"}
                titleStyle={{ fontWeight: '700' }} />
            <Text style={[fontStyles.txtNormal, { color: Colors.primary[1], marginTop: -6, textAlign: 'center', fontWeight: '500' }]}>{billDetail.code}</Text>
            <Hr />
            <ScrollView showsVerticalScrollIndicator={false}>
                <Stack paddingX={3} paddingBottom={2} paddingTop={3} space={0.5} flexDirection="row" justifyContent={"space-between"}>
                    <Stack flexDirection={"row"} alignItems="center">
                        <Text style={fontStyles.title}>Đơn hàng: </Text>
                        <TouchableOpacity
                            onPress={() => navigation.navigate('DetailOrderScreen', { id: orderId })}
                        ><Text style={fontStyles.txtLink}>#{orderDetail?.code}</Text></TouchableOpacity>
                    </Stack>
                    <Text style={fontStyles.titleLarge}>{currencyFormat(orderDetail.value_total)} {CURRENCY_MONEY.VND}</Text>
                </Stack>

                <Stack space={1} paddingX={3}>
                    <Text style={fontStyles.txtNormal}>Người mua:</Text>
                    <Text style={fontStyles.title}>{orderDetail?.buyer_name} | {orderDetail?.buyer_phone_number}</Text>
                    <Text style={fontStyles.txtNormal}>{orderDetail?.buyer_address}</Text>
                </Stack>

                <Stack padding={3} space={3}>
                    <Stack space={1}>
                        <Text style={fontStyles.txtNormal}>Nội dung: </Text>
                        <Row justifyContent={'space-between'}>
                            <Text style={fontStyles.title}>{billDetail?.title}</Text>
                        </Row>
                    </Stack>

                    {billDetail.status === 2 &&
                        <Row justifyContent={'space-between'}>
                            <Text style={fontStyles.txtNormal}>Ngày thực chuyển (Sale ghi nhận)</Text>
                            <Text>{moment(billDetail.payment_date, 'YYYY-MM-DD HH:mm:ss').format('DD/MM/YYYY')}</Text>
                        </Row>
                    }
                    {/* {billDetail.status === 2 &&
                        <Row justifyContent={'space-between'}>
                            <Text style={fontStyles.txtNormal}>Ngày thực chuyển (Kế toán ghi nhận):</Text>
                            <Text>{billDetail.payment_date_by_acc ? moment(billDetail.payment_date_by_acc, 'YYYY-MM-DD HH:mm:ss').format('DD/MM/YYYY') : 'Chưa có'}</Text>
                        </Row>
                    } */}
                    <Hr />

                    <Stack space={1.5} marginTop={1}>
                        <Stack>
                            <Text style={fontStyles.title}>Chi tiết phiếu thu</Text>
                        </Stack>
                        <Stack flexDirection="row" justifyContent={"space-between"}>
                            <Text style={fontStyles.txtNormal}>Nội dung</Text>
                            <Text style={fontStyles.txtNormal}>Số tiền (VNĐ)</Text>
                        </Stack>
                        {billDetail?.detail && billDetail?.detail.map((obj, i) =>
                            <Stack key={i} flexDirection="row" justifyContent={"space-between"} alignItems="flex-start">
                                <Text numberOfLines={2} style={[fontStyles.txtNormal, { maxWidth: "60%" }]}>{i + 1}. {obj.title}</Text>
                                <Text style={fontStyles.txtNormal}>{currencyFormat(obj.amount)}</Text>
                            </Stack>
                        )}
                    </Stack>
                    <Stack flexDirection="row" justifyContent={"space-between"}>
                        <Text></Text>
                        <View style={{ borderTopWidth: 1, borderColor: Colors.neutral[2], paddingVertical: 8 }}>
                            <Text style={fontStyles.txtPriceLarge}>Tổng: {currencyFormat(billDetail.amount)}</Text>
                        </View>
                    </Stack>
                </Stack>
                <Hr />
                <Stack p={3} space={2}>
                    <Row justifyContent={'space-between'} alignItems="center">
                        <Text style={fontStyles.txtNormal}>Số tiền thực chuyển:</Text>
                        <Input placeholder=""
                            width={"1/2"}
                            onChangeText={(value) => onChangeAmount(value)}
                            value={currencyFormat(amount)}
                            textAlign="right"
                            keyboardType="number-pad"
                            style={{ fontSize: 14, fontFamily: Fonts.family.SFProDisplay }}
                            margin={0}
                            padding={Platform.OS === 'android' ? 0 : 1}
                            paddingLeft={2}
                            paddingRight={2}
                        />
                    </Row>
                    <Row justifyContent={'space-between'} alignItems="center">
                        <Text style={fontStyles.txtNormal}>Ngày thực chuyển (Kế toán ghi nhận):</Text>
                        <DatePickerCustom
                            date={paymentDate}
                            onChangeDate={(date) => { setPaymentDate(date) }}
                            format="DD/MM/YYYY"
                            textStyle={{ paddingHorizontal: 12 }}
                        />
                    </Row>
                    <Stack space={2}>
                        <RadioSelect label="Đối soát thành công"
                            isChecked={statusConfirm === CONFIRMATION_STATUS.CONFIRMATION_STATUS_DONE}
                            onPress={() => setStatusConfirm(CONFIRMATION_STATUS.CONFIRMATION_STATUS_DONE)}
                        />
                        <RadioSelect label="Đối soát thất bại"
                            isChecked={statusConfirm === CONFIRMATION_STATUS.CONFIRMATION_STATUS_FAILED}
                            onPress={() => setStatusConfirm(CONFIRMATION_STATUS.CONFIRMATION_STATUS_FAILED)}
                        />
                        <RadioSelect label="Yêu cầu xác minh lại"
                            isChecked={statusConfirm === CONFIRMATION_STATUS.CONFIRMATION_STATUS_NEED_CHECK}
                            onPress={() => setStatusConfirm(CONFIRMATION_STATUS.CONFIRMATION_STATUS_NEED_CHECK)}
                        />
                    </Stack>
                </Stack>
            </ScrollView>
            {billDetail.status === 2 && billDetail.confirmation_status === 1 &&
                <Stack style={styles.viewBottom} space={3} shadow={3}>
                    <TouchableOpacity style={styles.btnSubmit} onPress={onPayment}>
                        <Text style={fontStyles.txtWhiteLarge}>Xác nhận</Text>
                    </TouchableOpacity>
                </Stack>
            }
        </View>
    );
})