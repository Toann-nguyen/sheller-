import { fontStyles, Images } from "app-assets";
import { currencyFormat } from "app-common";
import { ButtonBase, Default, Hr } from "app-component";
import { useStores } from "app-store";
import { CURRENCY_MONEY } from "core-assets";
import { BillPrinterModel } from "core-model";
import { useCoreStores } from "core-store";
import { observer } from "mobx-react";
import moment from "moment";
import { Image, Row, Stack, Text } from "native-base";
import * as React from 'react';
import { ScrollView, TouchableOpacity, View } from "react-native";
import Barcode from "react-native-barcode-builder";
import QRCode from 'react-native-qrcode-svg';
import Share from "react-native-share";
import Icon from "react-native-vector-icons/Ionicons";
import ViewShot from "react-native-view-shot";
import styles from "./styles/bill-printer";

interface options {
    title: string;
    url: string;
    message: string;
};

interface IProps {
    navigation: any,
    route: any
}
export const BillPrinterScreen = observer(({ navigation, route }: IProps) => {
    const { printerStore } = useStores();
    const { sessionStore } = useCoreStores();
    const printerDetail: BillPrinterModel = route.params.printer

    const ref = React.useRef<any>(null);
    const onPrinter = async () => {
        ref.current.capture().then(async uri => {
            printerStore.onPrinter(uri);
        });
    }

    const share = async (customOptions: options) => {
        try {
            await Share.open(customOptions);
        } catch (err) {
            console.log(err);
        }
    };

    const onShare = () => {
        ref.current.capture().then(async uri => {
            await share({
                title: "Sharing image file from awesome share app",
                message: "Please take a look at this image",
                url: uri,
            });
        });
    }

    const renderRightButton = () => {
        return <Row alignItems={"center"} space={3}>
            <TouchableOpacity onPress={onShare}>
                <Icon name="md-share-outline" size={20} />
            </TouchableOpacity>
        </Row>
    }

    return (
        <View style={styles.container}>
            <Default title="Xem trước mẫu phiếu thu" leftButton
                rightButton={() => renderRightButton()} />

            <ScrollView showsVerticalScrollIndicator={false} contentContainerStyle={{ paddingBottom: 100 }}>
                <ViewShot ref={ref} options={{ fileName: "Your-File-Name", format: "jpg", quality: 1 }}>
                    <Stack backgroundColor={"#fff"}>
                        <Stack px={3}>
                            {printerStore.configBillPrinter.logo.checked &&
                                <Image source={Images.logo2} style={{ width: 64, height: 63, alignSelf: 'center' }} />
                            }
                            <Row space={3} alignItems="flex-start" flex={1}>
                                {printerStore.configBillPrinter.qrCompanyCode.checked &&
                                    <QRCode
                                        value={printerStore.configBillPrinter.phoneNumber.value}
                                        size={60}
                                    />
                                }
                                <Stack flex={1}>
                                    <Text style={fontStyles.txtNormal}>{sessionStore.infoCompany.name}</Text>
                                    {printerStore.configBillPrinter.companyCode.checked &&
                                        <Text style={fontStyles.txtNormal}>MST: {sessionStore.infoCompany.id}</Text>
                                    }
                                    {printerStore.configBillPrinter.phoneNumber.checked &&
                                        <Text style={fontStyles.txtNormal}>Số điện thoại: {printerStore.configBillPrinter.phoneNumber.value}</Text>
                                    }
                                    {printerStore.configBillPrinter.address.checked &&
                                        <Text style={fontStyles.txtNormal}>Địa chỉ: {printerStore.configBillPrinter.address.value}</Text>
                                    }
                                    {printerStore.configBillPrinter.addressesStore.checked &&
                                        <Text style={fontStyles.txtNormal}>Nơi bán: {printerStore.configBillPrinter.addressesStore.value}</Text>
                                    }
                                </Stack>
                            </Row>
                        </Stack>
                        <Stack borderWidth={1} borderStyle="dashed" my={3} />
                        <Stack px={3}>
                            <Row alignSelf={"center"}>
                                <Text style={fontStyles.txtNormal}>Mã phiếu thu: {printerDetail.barcodeBill}</Text>
                            </Row>
                            {printerStore.configBillPrinter.barcodeBill.checked &&
                                <Barcode value={printerDetail.barcodeBill!} format="CODE128" height={40} />
                            }
                            {printerStore.configBillPrinter.createdDateBill.checked &&
                                <Text style={fontStyles.txtNormal}>Thời gian tạo phiếu thu: {moment(printerDetail.createdDateBill, 'YYYY-MM-DD HH:mm:ss').format("HH:mm DD/MM/YYYY")}</Text>
                            }
                            {printerStore.configBillPrinter.paymentDate.checked && printerDetail.paymentDate &&
                                <Text style={fontStyles.txtNormal}>Ngày thực chuyển (Sale ghi nhận): {moment(printerDetail.paymentDate, 'YYYY-MM-DD HH:mm:ss').format("DD/MM/YYYY")}</Text>
                            }
                            {printerStore.configBillPrinter.confirmPaymentDate.checked && printerDetail.confirmPaymentDate &&
                                <Text style={fontStyles.txtNormal}>Ngày thực chuyển (Kế toán ghi nhận): {moment(printerDetail.confirmPaymentDate, 'YYYY-MM-DD HH:mm:ss').format("DD/MM/YYYY")}</Text>
                            }
                            {printerStore.configBillPrinter.customerName.checked &&
                                <Text style={fontStyles.txtNormal}>Khách hàng: {printerDetail.customerName}</Text>
                            }
                            {printerStore.configBillPrinter.customerPhone.checked &&
                                <Text style={fontStyles.txtNormal}>Điện thoại: {printerDetail.customerPhone}</Text>
                            }
                            {printerStore.configBillPrinter.customerAddress.checked &&
                                <Text style={fontStyles.txtNormal}>Địa chỉ: {printerDetail.customerAddress}</Text>
                            }
                            {printerStore.configBillPrinter.saleName.checked &&
                                <Text style={fontStyles.txtNormal}>Nhân viên bán: {printerDetail.saleName}</Text>
                            }
                            {printerStore.configBillPrinter.noteBill.checked && printerDetail.noteBill &&
                                <Text style={fontStyles.txtNormal}>Nội dung phiếu thu: {printerDetail.noteBill}</Text>
                            }
                        </Stack>
                        <Stack borderWidth={1} borderStyle="dashed" my={3} />
                        <Stack>
                            <Row justifyContent="space-between" px={3}>
                                {printerStore.configBillPrinter.stt.checked &&
                                    <Stack flex={0.8} alignItems="flex-start">
                                        <Text style={fontStyles.txtNormal}>TT</Text>
                                    </Stack>
                                }
                                <Stack flex={5}>
                                    <Text style={fontStyles.txtNormal}>{printerStore.configBillPrinter.productName.value || "Sản phẩm"}</Text>
                                </Stack>
                                {printerStore.configBillPrinter.qty.checked &&
                                    <Stack flex={0.6} alignItems="flex-end">
                                        <Text style={fontStyles.txtNormal}>SL</Text>
                                    </Stack>
                                }
                                {printerStore.configBillPrinter.priceSetting.checked &&
                                    <Stack flex={2} alignItems="flex-end">
                                        <Text style={fontStyles.txtNormal}>Đơn giá </Text>
                                    </Stack>
                                }
                                {printerStore.configBillPrinter.amount.checked &&
                                    <Stack flex={2} alignItems="flex-end">
                                        <Text style={fontStyles.txtNormal}>Thành tiền</Text>
                                    </Stack>
                                }
                            </Row>
                            {printerDetail.products?.map((item, index) =>
                                <Row key={index} px={3} justifyContent="space-between">
                                    {printerStore.configBillPrinter.stt.checked &&
                                        <Stack flex={0.8} alignItems="flex-start">
                                            <Text style={fontStyles.subBase}>{index + 1}</Text>
                                        </Stack>
                                    }
                                    <Stack flex={5}>
                                        <Text style={fontStyles.subBase}>{item.name}</Text>
                                    </Stack>
                                    {printerStore.configBillPrinter.qty.checked &&
                                        <Stack flex={0.6} alignItems="flex-end">
                                            <Text style={fontStyles.subBase}>{item.qty}</Text>
                                        </Stack>
                                    }
                                    {printerStore.configBillPrinter.priceSetting.checked &&
                                        <Stack flex={2} alignItems="flex-end">
                                            <Text style={fontStyles.subBase}>{currencyFormat(item.amount)}</Text>
                                        </Stack>
                                    }
                                    {printerStore.configBillPrinter.amount.checked &&
                                        <Stack flex={2} alignItems="flex-end">
                                            <Text style={fontStyles.subBase}>{currencyFormat(Number(item.amount) * item.qty!)}</Text>
                                        </Stack>
                                    }
                                </Row>
                            )}
                            <Hr style={{ marginHorizontal: 12, marginVertical: 8, backgroundColor: "#000" }} />
                            <Stack px={3}>
                                <Row justifyContent={"space-between"}>
                                    <Text style={fontStyles.txtNormal}>Tổng tiền hàng</Text>
                                    <Text style={fontStyles.txtNormal}>{currencyFormat(printerDetail.totalAmount)} {printerStore.configBillPrinter.currency.checked && CURRENCY_MONEY.VND}</Text>
                                </Row>
                                {printerStore.configBillPrinter.totalFee.checked &&
                                    <Row justifyContent={"space-between"}>
                                        <Text style={fontStyles.txtNormal}>Tổng thuế & phí</Text>
                                        <Text style={fontStyles.txtNormal}>0 {printerStore.configBillPrinter.currency.checked && CURRENCY_MONEY.VND}</Text>
                                    </Row>
                                }
                                {printerStore.configBillPrinter.totalPromo.checked &&
                                    <Row justifyContent={"space-between"}>
                                        <Text style={fontStyles.txtNormal}>Tổng khuyến mãi</Text>
                                        <Text style={fontStyles.txtNormal}>0 {printerStore.configBillPrinter.currency.checked && CURRENCY_MONEY.VND}</Text>
                                    </Row>
                                }
                                {printerStore.configBillPrinter.totalDiscount.checked &&
                                    <Row justifyContent={"space-between"}>
                                        <Text style={fontStyles.txtNormal}>Tổng chiết khấu</Text>
                                        <Text style={fontStyles.txtNormal}>0 {printerStore.configBillPrinter.currency.checked && CURRENCY_MONEY.VND}</Text>
                                    </Row>
                                }
                            </Stack>
                            <Hr style={{ marginHorizontal: 12, marginVertical: 8, backgroundColor: "#000" }} />
                            <Stack px={3}>
                                <Row justifyContent={"space-between"}>
                                    <Text style={fontStyles.txtNormal}>Tổng cộng</Text>
                                    <Text style={fontStyles.txtNormal}>{currencyFormat(printerDetail.totalAmount)} {printerStore.configBillPrinter.currency.checked && CURRENCY_MONEY.VND}</Text>
                                </Row>
                                {printerStore.configBillPrinter.customerPayoff.checked &&
                                    <Row justifyContent={"space-between"}>
                                        <Text style={fontStyles.txtNormal}>Khách đưa</Text>
                                        <Text style={fontStyles.txtNormal}>{currencyFormat(printerDetail.totalAmount)} {printerStore.configBillPrinter.currency.checked && CURRENCY_MONEY.VND}</Text>
                                    </Row>
                                }
                                {printerStore.configBillPrinter.backMoney.checked &&
                                    <Row justifyContent={"space-between"}>
                                        <Text style={fontStyles.txtNormal}>Trả lại</Text>
                                        <Text style={fontStyles.txtNormal}>0 {printerStore.configBillPrinter.currency.checked && CURRENCY_MONEY.VND}</Text>
                                    </Row>
                                }
                            </Stack>
                            <Stack borderWidth={1} borderStyle="dashed" my={3} />
                            <Stack px={3}>
                                {printerStore.configBillPrinter.showPayType.checked &&
                                    <Text style={fontStyles.txtNormal}>Phương thức thanh toán: {printerDetail.paymentMethod || 'Chưa thanh toán'}</Text>
                                }
                                {/* {printerStore.configBillPrinter.showAccountBanking.checked &&
                                    <Text style={fontStyles.txtNormal}>Tài khoản nhận: Nguyen Trung Nghia - STK: 091277247832 - Ngân hàng TMCP Tiên phong - tài khoản cá nhân</Text>
                                }
                                {printerStore.configBillPrinter.qrPayment.checked &&
                                    <Stack alignSelf={"center"} mt={3}>
                                        <QRCode
                                            value="091277247832"
                                            size={200}
                                        />
                                    </Stack>
                                } */}
                            </Stack>
                            <Stack borderWidth={1} borderStyle="dashed" my={4} />
                            <Stack alignSelf={"center"} alignItems="center" pb={50}>
                                {printerStore.configBillPrinter.logoOres.checked &&
                                    <Image source={Images.logoSloganPrimary} style={{ width: 200, height: 60, resizeMode: 'contain' }} />
                                }
                                {printerStore.configBillPrinter.sloganOres.checked &&
                                    <Text style={fontStyles.txtNormal}>{printerStore.configBillPrinter.sloganOres.value}</Text>
                                }
                            </Stack>
                        </Stack>
                    </Stack>
                </ViewShot>
            </ScrollView>
            <Row justifyContent={"space-between"} position={"absolute"} shadow={3} backgroundColor={"#fff"} bottom={0} left={0} right={0} p={3} pb={5}>
                <ButtonBase label="In" template="PRIMARY" onPress={onPrinter} />
            </Row>
        </View>
    );
})