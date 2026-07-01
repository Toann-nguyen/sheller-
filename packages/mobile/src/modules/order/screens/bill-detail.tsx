import { Colors, fontStyles } from "app-assets";
import { currencyFormat } from "app-common";
import { Default, Hr } from "app-component";
import { useStores } from "app-store";
import { CURRENCY_MONEY } from "core-assets";
import { BillPrinterModel, ContactModel } from "core-model";
import { ContactAPI, OrderAPI } from "core-server";
import { useCoreStores } from "core-store";
import { observer } from "mobx-react";
import moment from "moment";
import { Row, Stack } from "native-base";
import * as React from 'react';
import { Alert, DeviceEventEmitter, ScrollView, Text, TouchableOpacity, View } from "react-native";
import Barcode from "react-native-barcode-builder";
import Icon from "react-native-vector-icons/Ionicons";
import styles from "./styles/detail-bill";
interface IProps {
    navigation: any;
    route: any;
}
export const BillDetailScreen = observer(({ navigation, route }: IProps) => {
    const { uiStore } = useStores();
    const { sessionStore } = useCoreStores();
    const id = route.params.id;
    const orderId = route.params?.orderId;
    const [billDetail, setBillDetail] = React.useState<any>([]);
    const [orderDetail, setOrderDetail] = React.useState<any>([]);
    const [contact, setContact] = React.useState<ContactModel>();
    React.useMemo(async () => {
        let res = await OrderAPI.detailOrders(orderId);
        setOrderDetail(res.Data.data)
    }, [orderId])

    React.useEffect(() => {
        let eventRefresh = DeviceEventEmitter.addListener("refreshDetailBill", getData)
        return () => {
            eventRefresh.remove()
        }
    }, [])

    const getContact = async () => {
        let res = await ContactAPI.detailContact(orderDetail.lead_id)
        setContact(res.Data.data)
    }

    React.useMemo(() => {
        getContact()
    }, [orderDetail])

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

    const onPayment = () => {
        navigation.navigate('SelectBillPaymentScreen', { bills: [billDetail] })
    }

    const onCancel = async () => {
        Alert.alert('Cảnh báo', 'Bạn có chắc chắn hủy phiếu thu',
            [
                {
                    text: 'Hủy bỏ',
                    onPress: () => console.log('Cancel Pressed'),
                    style: 'cancel',
                },
                {
                    text: 'Xác nhận', onPress: () => submitCancel(),
                    style: 'destructive',
                },
            ],
            { cancelable: false })
    }

    const submitCancel = async () => {
        uiStore.showLoading();
        let param = {
            id,
            status: 3
        }
        await OrderAPI.updateBills(param)
        uiStore.hideLoading()
        await getData();
        DeviceEventEmitter.emit('refreshDetailOrder')
    }
    const onPrinter = () => {
        let printerParam: BillPrinterModel = {
            //tt khách hàng
            customerName: contact?.fullname,
            customerPhone: contact?.phone_number,
            // customerPoint?
            customerAddress: contact?.address,
            //tt phiếu thu
            barcodeBill: billDetail.code,
            createdDateBill: billDetail.created_at,
            saleName: sessionStore.session?.fullname,
            noteBill: undefined,
            products: [{
                id: billDetail.code,
                name: billDetail.title,
                qty: 1,
                amount: billDetail.amount,
            }],
            //tt chi tiết nội dung thanh toán
            // totalFee?: string;
            // totalPromo?: string;
            // totalDiscount?: string;
            totalAmount: billDetail.amount,
            paymentMethod: billDetail?.payment_method?.text,
            paymentDate: billDetail?.payment_date,
            confirmPaymentDate: billDetail?.payment_date_by_acc,
            //tt thu
            // customerPayoff?: string;
            // backMoney?: string;
            //tt thanh toán
            // showPayType?: string;
            // showVAT?: string;
            // showAccountBanking?: string;
            // qrPayment?: string;
        }
        navigation.navigate('BillPrinterScreen', { printer: printerParam })
    }

    const renderRightButton = () => {
        return <Row alignItems={"center"} space={3}>
            <TouchableOpacity onPress={onPrinter}>
                <Icon name="md-print-outline" size={20} />
            </TouchableOpacity>
            {billDetail.status === 1 &&
                <TouchableOpacity onPress={onCancel}>
                    <Text style={fontStyles.txtPrice}>Hủy</Text>
                </TouchableOpacity>
            }
        </Row>
    }

    return (
        <View style={styles.container}>
            <Default leftButton title={billDetail.code}
                titleStyle={{ fontWeight: '700' }}
                rightButton={() => renderRightButton()} />
            <Text style={[fontStyles.txtNormal, { color: Colors.primary[1], marginTop: -6, textAlign: 'center', fontWeight: '500' }]}>{billDetail.status === 2 ? billDetail.confirmation_status_title : billDetail.status_title}</Text>
            {billDetail?.code &&
                <Stack alignItems={"center"}>
                    <Barcode value={billDetail.code} format="CODE128" height={40} />
                </Stack>
            }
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

                {/* <Stack space={1} paddingX={3} marginTop={3} paddingBottom={3}>
                    <Text style={fontStyles.txtNormal}>Thông tin khách hàng</Text>
                    <Text style={fontStyles.title}>{orderDetail?.buyer_name} | {orderDetail?.buyer_phone_number}</Text>
                </Stack> */}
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
                    {/* <Row justifyContent={'space-between'}>
                        <Text style={[fontStyles.txtNormal]}>Trạng thái phiếu thu</Text>
                        <Text style={[fontStyles.txtNormal, { color: Colors.primary[1] }]}>{billDetail.status === 2 ? billDetail.confirmation_status_title : billDetail.status_title}</Text>
                    </Row> */}
                    {/* <Row justifyContent={'space-between'}>
                        <Text style={fontStyles.txtNormal}>Ngày lập phiếu</Text>
                        <Text>{moment(billDetail.created_at, 'YYYY-MM-DD HH:mm:ss').format('DD/MM/YYYY')}</Text>
                    </Row> */}
                    {billDetail.status === 2 &&
                        <Row justifyContent={'space-between'}>
                            <Text style={fontStyles.txtNormal}>Ngày thực chuyển (Sale ghi nhận)</Text>
                            <Text>{moment(billDetail.payment_date, 'YYYY-MM-DD HH:mm:ss').format('DD/MM/YYYY')}</Text>
                        </Row>
                    }
                    {billDetail.status === 2 &&
                        <>
                            <Row justifyContent={'space-between'}>
                                <Text style={fontStyles.txtNormal}>Ngày thực chuyển (Kế toán ghi nhận):</Text>
                                <Text>{billDetail.payment_date_by_acc ? moment(billDetail.payment_date_by_acc, 'YYYY-MM-DD HH:mm:ss').format('DD/MM/YYYY') : 'Chưa có'}</Text>
                            </Row>
                            <Row justifyContent={'space-between'}>
                                <Text style={fontStyles.txtNormal}>Số tiền thực chuyển (Kế toán ghi nhận):</Text>
                                <Text style={fontStyles.title}>{currencyFormat(parseInt(billDetail.real_amount_by_acc))} {CURRENCY_MONEY.VND}</Text>
                            </Row>
                        </>
                    }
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
                <Stack padding={3} space={2}>
                    <Stack>
                        <Text style={fontStyles.title}>Thông tin hóa đơn</Text>
                    </Stack>
                    <Text style={fontStyles.txtNormal}>TODO: có lấy hóa đơn/không lấy hóa đơn</Text>
                    <Text style={fontStyles.txtNormal}>Hoá đơn: TODO: số hóa đơn VAT - ngày xuất {moment(billDetail.payment_date).format('DD/MM/YYYY')}</Text>
                </Stack>
            </ScrollView>
            {billDetail.status === 1 &&
                <Stack style={styles.viewBottom} space={3} shadow={3}>
                    <TouchableOpacity style={styles.btnSubmit} onPress={onPayment}>
                        <Text style={fontStyles.txtWhiteLarge}>Thanh toán</Text>
                    </TouchableOpacity>
                </Stack>
            }
        </View>
    );
})