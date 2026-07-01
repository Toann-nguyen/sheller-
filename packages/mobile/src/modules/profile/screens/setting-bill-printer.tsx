import { fontStyles, Images } from "app-assets";
import { ButtonBase, ButtonOutline, CheckBox, Default, Hr, RadioSelect } from "app-component";
import { useStores } from "app-store";
import { observer } from "mobx-react";
import { Input, Row, Stack } from "native-base";
import * as React from 'react';
import { Image, ScrollView, Text, TouchableOpacity, View } from "react-native";
import { KeyboardAwareScrollView } from "react-native-keyboard-aware-scroll-view";
import ReactNativeModal from "react-native-modal";
import Icon from "react-native-vector-icons/Ionicons";
import styles from "./styles/settings";
interface IValueEdit {
    isVisibled: boolean;
    value?: any;
    defaultValue?: any;
    title?: string;
    field?: string;
}

interface IProps {
    navigation: any
}
export const SettingBillPrinterScreen = observer(({ navigation }: IProps) => {
    const { printerStore } = useStores();
    const [editer, setEditData] = React.useState<IValueEdit>({
        isVisibled: false,
        value: undefined,
        defaultValue: undefined,
    })

    React.useMemo(() => {
        if (printerStore.configBillPrinter.phoneNumber) {

        }

    }, [])

    const onUpdateValue = () => {
        if (!editer?.field) return;
        printerStore.configBillPrinter[editer.field].value = editer.value;
        setEditData({
            isVisibled: false,
            value: undefined,
            defaultValue: undefined,
            field: undefined,
        })
    }

    return (
        <View style={styles.container}>
            <Default title="Thiết lập phiếu thu" leftButton />
            <ScrollView showsVerticalScrollIndicator={false} contentContainerStyle={{ paddingBottom: 100 }}>
                <Row px={3} space={8}>
                    <Text style={fontStyles.titleLarge}>Cỡ chữ</Text>
                    <RadioSelect label="Tiêu chuẩn" isChecked={printerStore.configBillPrinter.fontSize === 'normal'} onPress={() => printerStore.configBillPrinter.fontSize = 'normal'} />
                    <RadioSelect label="Lớn" isChecked={printerStore.configBillPrinter.fontSize === 'large'} onPress={() => printerStore.configBillPrinter.fontSize = 'large'} />
                </Row>
                <Hr style={{ marginVertical: 8 }} />
                <Stack space={3} px={3}>
                    <Text style={fontStyles.titleLarge}>Thông tin chung</Text>
                    <Row justifyContent={"space-between"} alignItems="center" >
                        <Row space={1} alignItems="center">
                            <CheckBox template="PRIMARY" isChecked={printerStore.configBillPrinter.logo.checked} onPress={() => printerStore.configBillPrinter.logo.checked = !printerStore.configBillPrinter.logo.checked} />
                            <Image source={Images.logo2} style={{ width: 57, height: 23, resizeMode: "cover" }} />
                            <Text style={fontStyles.txtNormal}>Logo cửa hàng/công ty</Text>
                        </Row>
                        <Row space={1} alignItems="center">
                            <Text style={fontStyles.txtNormal}>Ảnh nhỏ</Text>
                            <Icon name="ios-chevron-forward-sharp" />
                        </Row>
                    </Row>
                    <Row alignItems="center">
                        <CheckBox template="PRIMARY"
                            isChecked={printerStore.configBillPrinter.companyCode.checked}
                            onPress={() => printerStore.configBillPrinter.companyCode.checked = !printerStore.configBillPrinter.companyCode.checked}
                        />
                        <Text style={fontStyles.txtNormal}>Mã số thuế</Text>
                    </Row>
                    <Row alignItems="center" justifyContent={"space-between"}>
                        <Row alignItems="center">
                            <CheckBox template="PRIMARY"
                                isChecked={printerStore.configBillPrinter.phoneNumber.checked}
                                onPress={() => printerStore.configBillPrinter.phoneNumber.checked = !printerStore.configBillPrinter.phoneNumber.checked}
                            />
                            <TouchableOpacity onPress={() => setEditData({
                                isVisibled: true,
                                defaultValue: printerStore.configBillPrinter.phoneNumber.value,
                                title: 'Số điện thoại cửa hàng/công ty',
                                field: 'phoneNumber'
                            })}>
                                <Stack>
                                    <Text style={fontStyles.sub}>Số điện thoại cửa hàng/công ty</Text>
                                    <Text style={fontStyles.txtNormal}>{printerStore.configBillPrinter.phoneNumber.value}</Text>
                                </Stack>
                            </TouchableOpacity>
                        </Row>
                        <Row>
                            <Icon name="ios-chevron-forward-sharp" />
                        </Row>
                    </Row>
                    <Row alignItems="center" justifyContent={"space-between"}>
                        <Row alignItems="center">
                            <CheckBox template="PRIMARY"
                                isChecked={printerStore.configBillPrinter.address.checked}
                                onPress={() => printerStore.configBillPrinter.address.checked = !printerStore.configBillPrinter.address.checked}
                            />
                            <TouchableOpacity onPress={() => setEditData({
                                isVisibled: true,
                                defaultValue: printerStore.configBillPrinter.address.value,
                                title: 'Địa chỉ cửa hàng/công ty',
                                field: 'address'
                            })}>
                                <Stack>
                                    <Text style={fontStyles.sub}>Địa chỉ cửa hàng/công ty</Text>
                                    <Text style={fontStyles.txtNormal}>{printerStore.configBillPrinter.address.value}</Text>
                                </Stack>
                            </TouchableOpacity>
                        </Row>
                        <Row>
                            <Icon name="ios-chevron-forward-sharp" />
                        </Row>
                    </Row>
                    <Row alignItems="center" justifyContent={"space-between"}>
                        <Row alignItems="center">
                            <CheckBox template="PRIMARY"
                                isChecked={printerStore.configBillPrinter.addressesStore.checked}
                                onPress={() => printerStore.configBillPrinter.addressesStore.checked = !printerStore.configBillPrinter.addressesStore.checked}
                            />
                            <TouchableOpacity onPress={() => setEditData({
                                isVisibled: true,
                                defaultValue: printerStore.configBillPrinter.addressesStore.value,
                                title: 'Nơi bán',
                                field: 'addressesStore'
                            })}>
                                <Stack>
                                    <Text style={fontStyles.sub}>Nơi bán</Text>
                                    <Text style={fontStyles.txtNormal}>{printerStore.configBillPrinter.addressesStore.value}</Text>
                                </Stack>
                            </TouchableOpacity>
                        </Row>
                        <Row>
                            <Icon name="ios-chevron-forward-sharp" />
                        </Row>
                    </Row>
                    <Row alignItems="center">
                        <CheckBox template="PRIMARY"
                            isChecked={printerStore.configBillPrinter.qrCompanyCode.checked}
                            onPress={() => printerStore.configBillPrinter.qrCompanyCode.checked = !printerStore.configBillPrinter.qrCompanyCode.checked}
                        />
                        <Text style={fontStyles.txtNormal}>Mã QR cửa hàng/công ty</Text>
                    </Row>
                </Stack>
                <Hr style={{ marginVertical: 8 }} />
                <Stack space={3} px={3}>
                    <Text style={fontStyles.titleLarge}>Thông tin khách hàng</Text>
                    <Row alignItems="center">
                        <CheckBox template="PRIMARY"
                            isChecked={printerStore.configBillPrinter.customerName.checked}
                            onPress={() => printerStore.configBillPrinter.customerName.checked = !printerStore.configBillPrinter.customerName.checked}
                        />
                        <Text style={fontStyles.txtNormal}>Tên khách hàng</Text>
                    </Row>
                    <Row alignItems="center">
                        <CheckBox template="PRIMARY"
                            isChecked={printerStore.configBillPrinter.customerPhone.checked}
                            onPress={() => printerStore.configBillPrinter.customerPhone.checked = !printerStore.configBillPrinter.customerPhone.checked}
                        />
                        <Text style={fontStyles.txtNormal}>Số điện thoại khách hàng</Text>
                    </Row>
                    <Row alignItems="center">
                        <CheckBox template="PRIMARY"
                            isChecked={printerStore.configBillPrinter.customerPoint.checked}
                            onPress={() => printerStore.configBillPrinter.customerPoint.checked = !printerStore.configBillPrinter.customerPoint.checked}
                        />
                        <Text style={fontStyles.txtNormal}>Điểm tích lũy khách hàng</Text>
                    </Row>
                    <Row alignItems="center">
                        <CheckBox template="PRIMARY"
                            isChecked={printerStore.configBillPrinter.customerAddress.checked}
                            onPress={() => printerStore.configBillPrinter.customerAddress.checked = !printerStore.configBillPrinter.customerAddress.checked}
                        />
                        <Text style={fontStyles.txtNormal}>Địa chỉ khách hàng</Text>
                    </Row>
                </Stack>
                <Hr style={{ marginVertical: 8 }} />
                <Stack space={3} px={3}>
                    <Text style={fontStyles.titleLarge}>Nội dung thanh toán</Text>
                    <Row alignItems="center">
                        <CheckBox template="PRIMARY"
                            isChecked={printerStore.configBillPrinter.currency.checked}
                            onPress={() => printerStore.configBillPrinter.currency.checked = !printerStore.configBillPrinter.currency.checked}
                        />
                        <Text style={fontStyles.txtNormal}>Hiển thị đơn vị tiền</Text>
                    </Row>
                    <Row alignItems="center">
                        <CheckBox template="PRIMARY"
                            isChecked={printerStore.configBillPrinter.stt.checked}
                            onPress={() => printerStore.configBillPrinter.stt.checked = !printerStore.configBillPrinter.stt.checked}
                        />
                        <Text style={fontStyles.txtNormal}>Hiển thị STT</Text>
                    </Row>

                    <Row alignItems="center" justifyContent={"space-between"}>
                        <Row alignItems="center">
                            <TouchableOpacity onPress={() => setEditData({
                                isVisibled: true,
                                defaultValue: printerStore.configBillPrinter.productName.value || "Sản phẩm",
                                title: 'sản phẩm hoặc dịch vụ',
                                field: 'productName'
                            })}>
                                <Stack>
                                    <Text style={fontStyles.sub}>Tên sản phẩm/dịch vụ</Text>
                                    <Text style={fontStyles.txtNormal}>{printerStore.configBillPrinter.productName.value || "Sản phẩm"}</Text>
                                </Stack>
                            </TouchableOpacity>
                        </Row>
                        <Row>
                            <Icon name="ios-chevron-forward-sharp" />
                        </Row>
                    </Row>
                    <Row alignItems="center">
                        <CheckBox template="PRIMARY"
                            isChecked={printerStore.configBillPrinter.qty.checked}
                            onPress={() => printerStore.configBillPrinter.qty.checked = !printerStore.configBillPrinter.qty.checked}
                        />
                        <Text style={fontStyles.txtNormal}>Số lượng</Text>
                    </Row>
                    <Row alignItems="center">
                        <CheckBox template="PRIMARY"
                            isChecked={printerStore.configBillPrinter.priceSetting.checked}
                            onPress={() => printerStore.configBillPrinter.priceSetting.checked = !printerStore.configBillPrinter.priceSetting.checked}
                        />
                        <Text style={fontStyles.txtNormal}>Đơn giá</Text>
                    </Row>
                    <Row alignItems="center">
                        <CheckBox template="PRIMARY"
                            isChecked={printerStore.configBillPrinter.amount.checked}
                            onPress={() => printerStore.configBillPrinter.amount.checked = !printerStore.configBillPrinter.amount.checked}
                        />
                        <Text style={fontStyles.txtNormal}>Thành tiền</Text>
                    </Row>
                </Stack>
                <Hr style={{ marginVertical: 8 }} />
                <Stack space={3} px={3}>
                    <Text style={fontStyles.titleLarge}>Thông tin phiếu thu</Text>
                    <Row alignItems="center">
                        <CheckBox template="PRIMARY"
                            isChecked={printerStore.configBillPrinter.barcodeBill.checked}
                            onPress={() => printerStore.configBillPrinter.barcodeBill.checked = !printerStore.configBillPrinter.barcodeBill.checked}
                        />
                        <Text style={fontStyles.txtNormal}>Barcode mã phiếu thu</Text>
                    </Row>
                    <Row alignItems="center">
                        <CheckBox template="PRIMARY"
                            isChecked={printerStore.configBillPrinter.createdDateBill.checked}
                            onPress={() => printerStore.configBillPrinter.createdDateBill.checked = !printerStore.configBillPrinter.createdDateBill.checked}
                        />
                        <Text style={fontStyles.txtNormal}>Thời gian tạo phiếu thu</Text>
                    </Row>
                    <Row alignItems="center">
                        <CheckBox template="PRIMARY"
                            isChecked={printerStore.configBillPrinter.paymentDate.checked}
                            onPress={() => printerStore.configBillPrinter.paymentDate.checked = !printerStore.configBillPrinter.paymentDate.checked}
                        />
                        <Text style={fontStyles.txtNormal}>Ngày thực chuyển(Sale ghi nhận)</Text>
                    </Row>
                    <Row alignItems="center">
                        <CheckBox template="PRIMARY"
                            isChecked={printerStore.configBillPrinter.confirmPaymentDate.checked}
                            onPress={() => printerStore.configBillPrinter.confirmPaymentDate.checked = !printerStore.configBillPrinter.confirmPaymentDate.checked}
                        />
                        <Text style={fontStyles.txtNormal}>Ngày thực chuyển(Kế toán ghi nhận)</Text>
                    </Row>
                    <Row alignItems="center">
                        <CheckBox template="PRIMARY"
                            isChecked={printerStore.configBillPrinter.saleName.checked}
                            onPress={() => printerStore.configBillPrinter.saleName.checked = !printerStore.configBillPrinter.saleName.checked}
                        />
                        <Text style={fontStyles.txtNormal}>Nhân viên bán hàng</Text>
                    </Row>
                    <Row alignItems="center">
                        <CheckBox template="PRIMARY"
                            isChecked={printerStore.configBillPrinter.noteBill.checked}
                            onPress={() => printerStore.configBillPrinter.noteBill.checked = !printerStore.configBillPrinter.noteBill.checked}
                        />
                        <Text style={fontStyles.txtNormal}>Nội dung phiếu thu</Text>
                    </Row>
                </Stack>
                <Hr style={{ marginVertical: 8 }} />
                <Stack space={3} px={3}>
                    <Text style={fontStyles.titleLarge}>Thông tin chi tiết nội dung thanh toán</Text>
                    <Row alignItems="center">
                        <CheckBox template="PRIMARY"
                            isChecked={printerStore.configBillPrinter.totalFee.checked}
                            onPress={() => printerStore.configBillPrinter.totalFee.checked = !printerStore.configBillPrinter.totalFee.checked}
                        />
                        <Text style={fontStyles.txtNormal}>Tổng thuế phí</Text>
                    </Row>
                    <Row alignItems="center">
                        <CheckBox template="PRIMARY"
                            isChecked={printerStore.configBillPrinter.totalPromo.checked}
                            onPress={() => printerStore.configBillPrinter.totalPromo.checked = !printerStore.configBillPrinter.totalPromo.checked}
                        />
                        <Text style={fontStyles.txtNormal}>Tổng khuyến mãi</Text>
                    </Row>
                    <Row alignItems="center">
                        <CheckBox template="PRIMARY"
                            isChecked={printerStore.configBillPrinter.totalDiscount.checked}
                            onPress={() => printerStore.configBillPrinter.totalDiscount.checked = !printerStore.configBillPrinter.totalDiscount.checked}
                        />
                        <Text style={fontStyles.txtNormal}>Tổng chiết khấu</Text>
                    </Row>
                </Stack>
                <Hr style={{ marginVertical: 8 }} />
                <Stack space={3} px={3}>
                    <Text style={fontStyles.titleLarge}>Thông tin thu trên POS</Text>
                    <Row alignItems="center">
                        <CheckBox template="PRIMARY"
                            isChecked={printerStore.configBillPrinter.customerPayoff.checked}
                            onPress={() => printerStore.configBillPrinter.customerPayoff.checked = !printerStore.configBillPrinter.customerPayoff.checked}
                        />
                        <Text style={fontStyles.txtNormal}>Khách đưa</Text>
                    </Row>
                    <Row alignItems="center">
                        <CheckBox template="PRIMARY"
                            isChecked={printerStore.configBillPrinter.backMoney.checked}
                            onPress={() => printerStore.configBillPrinter.backMoney.checked = !printerStore.configBillPrinter.backMoney.checked}
                        />
                        <Text style={fontStyles.txtNormal}>Trả lại</Text>
                    </Row>
                </Stack>
                <Hr style={{ marginVertical: 8 }} />
                <Stack space={3} px={3}>
                    <Text style={fontStyles.titleLarge}>Thông tin thanh toán</Text>
                    <Row alignItems="center">
                        <CheckBox template="PRIMARY"
                            isChecked={printerStore.configBillPrinter.showPayType.checked}
                            onPress={() => printerStore.configBillPrinter.showPayType.checked = !printerStore.configBillPrinter.showPayType.checked}
                        />
                        <Text style={fontStyles.txtNormal}>Hiển thị phương thức thanh toán </Text>
                    </Row>
                    <Row alignItems="center">
                        <CheckBox template="PRIMARY"
                            isChecked={printerStore.configBillPrinter.showVAT.checked}
                            onPress={() => printerStore.configBillPrinter.showVAT.checked = !printerStore.configBillPrinter.showVAT.checked}
                        />
                        <Text style={fontStyles.txtNormal}>Hiển thị nội dung có lấy thuế VAT?</Text>
                    </Row>
                    <Row alignItems="center">
                        <CheckBox template="PRIMARY"
                            isChecked={printerStore.configBillPrinter.showAccountBanking.checked}
                            onPress={() => printerStore.configBillPrinter.showAccountBanking.checked = !printerStore.configBillPrinter.showAccountBanking.checked}
                        />
                        <Text style={fontStyles.txtNormal}>Hiển thị tài khoản nhận tiền thanh toán</Text>
                    </Row>
                    <Row alignItems="center">
                        <CheckBox template="PRIMARY"
                            isChecked={printerStore.configBillPrinter.qrPayment.checked}
                            onPress={() => printerStore.configBillPrinter.qrPayment.checked = !printerStore.configBillPrinter.qrPayment.checked}
                        />
                        <Text style={fontStyles.txtNormal}>Mã QR thanh toán nhanh</Text>
                    </Row>
                </Stack>
                <Hr style={{ marginVertical: 8 }} />
                <Stack space={3} px={3}>
                    <Text style={fontStyles.titleLarge}>Thông tin thêm</Text>
                    <Row alignItems="center">
                        <CheckBox template="PRIMARY"
                            isChecked={printerStore.configBillPrinter.logoOres.checked}
                            onPress={() => printerStore.configBillPrinter.logoOres.checked = !printerStore.configBillPrinter.logoOres.checked}
                        />
                        <Text style={fontStyles.txtNormal}>Logo ORES</Text>
                    </Row>
                    <Row alignItems="center" justifyContent={"space-between"}>
                        <Row alignItems="center">
                            <CheckBox template="PRIMARY"
                                isChecked={printerStore.configBillPrinter.sloganOres.checked}
                                onPress={() => printerStore.configBillPrinter.sloganOres.checked = !printerStore.configBillPrinter.sloganOres.checked}
                            />
                            <TouchableOpacity onPress={() => setEditData({
                                isVisibled: true,
                                defaultValue: printerStore.configBillPrinter.sloganOres.value,
                                title: 'Chân hóa đơn',
                                field: 'sloganOres'
                            })}>
                                <Stack>
                                    <Text style={fontStyles.sub}>Chân hóa đơn</Text>
                                    <Text style={fontStyles.txtNormal}>{printerStore.configBillPrinter.sloganOres.value}</Text>
                                </Stack>
                            </TouchableOpacity>
                        </Row>
                        <Row>
                            <Icon name="ios-chevron-forward-sharp" />
                        </Row>
                    </Row>
                </Stack>
            </ScrollView>
            <Row justifyContent={"space-between"} position={"absolute"} shadow={3} backgroundColor={"#fff"} bottom={0} left={0} right={0} p={3} pb={5}>
                <ButtonOutline label="Xem trước" template="PRIMARY" onPress={() => { navigation.navigate('PreviewBillPrintingScreen') }} style={{ width: "48%" }} />
                <ButtonBase label="Cập nhật" template="PRIMARY" onPress={() => { }} style={{ width: "48%" }} />
            </Row>

            <ReactNativeModal isVisible={editer.isVisibled} style={{ margin: 0, justifyContent: 'flex-end', }}
                onBackdropPress={() => {
                    setEditData({
                        isVisibled: false,
                    })
                }}
                onBackButtonPress={() => {
                    setEditData({
                        isVisibled: false,
                    })
                }}
            >
                <TouchableOpacity activeOpacity={1} style={{ flex: 1 }}
                    onPress={() => {
                        setEditData({
                            isVisibled: false,
                        })
                    }}>
                    <KeyboardAwareScrollView showsVerticalScrollIndicator={false} contentContainerStyle={{ flex: 1, justifyContent: 'flex-end', }}>
                        <Stack backgroundColor={"#fff"} p={3} pb={5} borderTopRadius={12}>
                            <Text style={[fontStyles.titleLarge, { textAlign: 'center', marginBottom: 12 }]}>{editer.title}</Text>
                            <Input
                                marginBottom={6}
                                defaultValue={editer.defaultValue}
                                onChangeText={(value) => { editer.value = value }}
                                variant="underlined"
                                placeholder={"Nhập " + editer.title?.toLocaleLowerCase()}
                            />
                            <ButtonBase label="Xác nhận" onPress={onUpdateValue} template="PRIMARY" />
                        </Stack>
                    </KeyboardAwareScrollView>
                </TouchableOpacity>
            </ReactNativeModal>
        </View>
    );
})