import { fontStyles, Images } from "app-assets";
import { ButtonBase, ButtonOutline, Default, Hr } from "app-component";
import { useStores } from "app-store";
import { CURRENCY_MONEY } from "core-assets";
import { useCoreStores } from "core-store";
import { observer } from "mobx-react";
import { Image, Row, Stack, Text } from "native-base";
import * as React from 'react';
import { ScrollView, View } from "react-native";
import Barcode from "react-native-barcode-builder";
import QRCode from 'react-native-qrcode-svg';
import ViewShot from "react-native-view-shot";
import styles from "./styles/settings";
interface IProps {
    navigation: any
}
export const PreviewBillPrintingScreen = observer(({ navigation }: IProps) => {
    const { printerStore } = useStores();
    const { sessionStore } = useCoreStores();
    const ref = React.useRef<any>(null);
    const onPrinterTesting = async () => {
        ref.current.capture().then(async uri => {
            printerStore.onPrinter(uri);
        });
    }

    return (
        <View style={styles.container}>
            <Default title="Xem trước mẫu phiếu thu" leftButton />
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
                                <Text style={fontStyles.txtNormal}>Mã phiếu thu: PTT2023010100001</Text>
                            </Row>
                            {printerStore.configBillPrinter.barcodeBill.checked &&
                                <Barcode value={"PTT2023010100001"} format="CODE128" height={40} />
                            }
                            {printerStore.configBillPrinter.createdDateBill.checked &&
                                <Text style={fontStyles.txtNormal}>Thời gian tạo phiếu thu: 12:23 01/01/2023</Text>
                            }
                            {printerStore.configBillPrinter.paymentDate.checked &&
                                <Text style={fontStyles.txtNormal}>Ngày thực chuyển(Sale ghi nhận): 12:23 05/01/2023</Text>
                            }
                            {printerStore.configBillPrinter.confirmPaymentDate.checked &&
                                <Text style={fontStyles.txtNormal}>Ngày thực chuyển(Kế toán ghi nhận): 12:23 05/01/2023</Text>
                            }
                            {printerStore.configBillPrinter.customerName.checked &&
                                <Text style={fontStyles.txtNormal}>Khách hàng: Nguyen Trung Nghia</Text>
                            }
                            {printerStore.configBillPrinter.customerPhone.checked &&
                                <Text style={fontStyles.txtNormal}>Điện thoại: 0987654321</Text>
                            }
                            {printerStore.configBillPrinter.customerAddress.checked &&
                                <Text style={fontStyles.txtNormal}>Địa chỉ: 67A Trương Định, Hai Bà Trưng, Hà Nội</Text>
                            }
                            {printerStore.configBillPrinter.saleName.checked &&
                                <Text style={fontStyles.txtNormal}>Nhân viên bán: SM Nghia Tran</Text>
                            }
                            {printerStore.configBillPrinter.noteBill.checked &&
                                <Text style={fontStyles.txtNormal}>Nội dung phiếu thu: Thanh toán một kỳ đơn hàng 202301030002</Text>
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
                                    <Stack flex={0.8} alignItems="flex-end">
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
                            {[1, 2].map((item, index) =>
                                <Row key={index} px={3} justifyContent="space-between">
                                    {printerStore.configBillPrinter.stt.checked &&
                                        <Stack flex={0.8} alignItems="flex-start">
                                            <Text style={fontStyles.subBase}>{index + 1}</Text>
                                        </Stack>
                                    }
                                    <Stack flex={5}>
                                        <Text style={fontStyles.subBase}>Khóa học Tiếng Anh cơ bản 1 (Giáo viên Anh, 20-30 tuổi)</Text>
                                    </Stack>
                                    {printerStore.configBillPrinter.qty.checked &&
                                        <Stack flex={0.8} alignItems="flex-end">
                                            <Text style={fontStyles.subBase}>555</Text>
                                        </Stack>
                                    }
                                    {printerStore.configBillPrinter.priceSetting.checked &&
                                        <Stack flex={2} alignItems="flex-end">
                                            <Text style={fontStyles.subBase}>1.000.000</Text>
                                        </Stack>
                                    }
                                    {printerStore.configBillPrinter.amount.checked &&
                                        <Stack flex={2} alignItems="flex-end">
                                            <Text style={fontStyles.subBase}>5.000.000</Text>
                                        </Stack>
                                    }
                                </Row>
                            )}
                            <Hr style={{ marginHorizontal: 12, marginVertical: 8, backgroundColor: "#000" }} />
                            <Stack px={3}>
                                <Row justifyContent={"space-between"}>
                                    <Text style={fontStyles.txtNormal}>Tổng tiền hàng</Text>
                                    <Text style={fontStyles.txtNormal}>5.000.000 {printerStore.configBillPrinter.currency.checked && CURRENCY_MONEY.VND}</Text>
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
                                    <Text style={fontStyles.txtNormal}>5.000.000 {printerStore.configBillPrinter.currency.checked && CURRENCY_MONEY.VND}</Text>
                                </Row>
                                {printerStore.configBillPrinter.customerPayoff.checked &&
                                    <Row justifyContent={"space-between"}>
                                        <Text style={fontStyles.txtNormal}>Khách đưa</Text>
                                        <Text style={fontStyles.txtNormal}>5.000.000 {printerStore.configBillPrinter.currency.checked && CURRENCY_MONEY.VND}</Text>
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
                                    <Text style={fontStyles.txtNormal}>Phương thức thanh toán: Chuyển khoản qua tài khoản ngân hàng</Text>
                                }
                                {printerStore.configBillPrinter.showAccountBanking.checked &&
                                    <Text style={fontStyles.txtNormal}>Tài khoản nhận: Nguyen Trung Nghia - STK: 091277247832 - Ngân hàng TMCP Tiên phong - tài khoản cá nhân</Text>
                                }
                                {printerStore.configBillPrinter.qrPayment.checked &&
                                    <Stack alignSelf={"center"} mt={3}>
                                        <QRCode
                                            value="091277247832"
                                            size={200}
                                        />
                                    </Stack>
                                }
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
                <ButtonOutline label="Quay lại" template="PRIMARY" onPress={() => { navigation.goBack() }} style={{ width: "48%" }} />
                <ButtonBase label="In thử" template="PRIMARY" onPress={onPrinterTesting} style={{ width: "48%" }} />
            </Row>
        </View>
    );
})