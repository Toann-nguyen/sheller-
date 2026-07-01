
import { Colors } from "app-assets";
import { Default, TextError } from "app-component";
import { TaxAddressModel } from "core-model";
import { ContactAPI } from "core-server";
import { observer } from "mobx-react";
import { Input, Stack, Toast } from "native-base";
import * as React from 'react';
import { DeviceEventEmitter, Keyboard, LayoutAnimation, Text, TouchableOpacity, View } from "react-native";
import { KeyboardAwareScrollView } from "react-native-keyboard-aware-scroll-view";
import Icon from "react-native-vector-icons/Ionicons";
import styles from "./styles/order-create-edit-vat";
interface IProps {
    navigation: any;
    route: any;
}
export const OrderCreateEditVATScreen = observer(({ navigation, route }: IProps) => {

    let infoContact = route.params?.infoContact;
    const [create, setCreate] = React.useState<TaxAddressModel>(new TaxAddressModel())
    const [isValidate, setValidate] = React.useState(false);
    let data = route.params?.data
    let title = data ? "Sửa địa chỉ nhận hóa đơn" : 'Thêm địa chỉ nhận hóa đơn';
    const [keyboardStatus, setKeyboardStatus] = React.useState<boolean>(false);
    React.useEffect(() => {
        const showSubscription = Keyboard.addListener("keyboardDidShow", () => {
            LayoutAnimation.easeInEaseOut();
            setKeyboardStatus(true);
        });
        const hideSubscription = Keyboard.addListener("keyboardDidHide", () => {
            LayoutAnimation.easeInEaseOut();
            setKeyboardStatus(false);
        });

        return () => {
            showSubscription.remove();
            hideSubscription.remove();
        };
    }, []);

    React.useEffect(() => {
        if (data) {
            let model = new TaxAddressModel();
            model.fromJson(data);
            setCreate(model)
        }
    }, [data])

    const onUpdate = async () => {
        if (!Validate()) {
            return;
        }
        create.lead_id = infoContact.id;
        let param: any = create;
        let res = await ContactAPI.updateTaxAddress(param);
        if (res.Status) {
            Toast.show({ title: "Cập nhật địa chỉ thành công", placement: "top", backgroundColor: Colors.primary[1], duration: 3000 })
            DeviceEventEmitter.emit('refreshTaxAddress')
            navigation.goBack();
        } else {
            Toast.show({ title: res.Message, placement: "top", backgroundColor: 'red.500', duration: 3000 })

        }
    }

    const Validate = () => {
        setValidate(true)
        if (!create.tax_code || create.tax_code.length === 0) {
            return false;
        }
        if (!create.business_name || create.business_name.length === 0) {
            return false;
        }
        if (!create.address || create.address.length === 0) {
            return false;
        }
        if (!create.email || create.email.length === 0) {
            return false;
        }

        if (!create.buyer_name || create.buyer_name.length === 0) {
            return false;
        }
        if (!create.phone_number || create.phone_number.length === 0) {
            return false;
        }
        return true;
    }

    const onSubmit = async () => {
        if (!Validate()) {
            return;
        }
        create.lead_id = infoContact.id;
        let param: any = create;
        let res = await ContactAPI.createTaxAddress(param);
        if (res.Status) {
            Toast.show({ title: "Tạo địa chỉ mới thành công", placement: "top", backgroundColor: Colors.primary[1], duration: 3000 })
            DeviceEventEmitter.emit('refreshTaxAddress')
            navigation.goBack();
        } else {
            Toast.show({ title: res.Message, placement: "top", backgroundColor: 'red.500', duration: 3000 })
        }
    }
    return (
        <View style={styles.container}>
            <Default leftButton title={title} />
            <KeyboardAwareScrollView
                contentContainerStyle={{
                    flex: 1,
                    width: '100%',
                    height: '100%',
                }}
            >
                <Stack space={3} paddingY={3}>
                    <Stack paddingX={3}>
                        <Text style={styles.txtLabel}>Mã số thuế</Text>
                        <Input clearButtonMode="while-editing" variant={'underlined'}
                            placeholder="Nhập mã số thuế"
                            style={styles.txtTitleBold}
                            defaultValue={create.tax_code}
                            onChangeText={(value) => create.tax_code = value}
                        />
                        {isValidate && (!create?.tax_code || create.tax_code.length === 0) &&
                            <Stack backgroundColor={Colors.semantic[2]} paddingX={2} paddingY={1} marginX={3}>
                                <TextError message={"Vui lòng nhập mã số thuế"} />
                            </Stack>
                        }
                    </Stack>
                    <Stack paddingX={3}>
                        <Text style={styles.txtLabel}>Doanh nghiệp</Text>
                        <Input clearButtonMode="while-editing" variant={'underlined'}
                            placeholder="Nhập tên doanh nghiệp"
                            style={styles.txtTitleBold}
                            defaultValue={create.business_name}
                            onChangeText={(value) => create.business_name = value}
                        />
                        {isValidate && (!create?.business_name || create.business_name.length === 0) &&
                            <Stack backgroundColor={Colors.semantic[2]} paddingX={2} paddingY={1} marginX={3}>
                                <TextError message={"Vui lòng nhập tên doanh nghiệp"} />
                            </Stack>
                        }
                    </Stack>
                    <Stack paddingX={3}>
                        <Text style={styles.txtLabel}>Địa chỉ Công ty</Text>
                        <Input clearButtonMode="while-editing" variant={'underlined'}
                            placeholder="Nhập địa chỉ"
                            style={styles.txtTitleBold}
                            defaultValue={create.address}
                            onChangeText={(value) => create.address = value}
                        />
                        {isValidate && (!create?.address || create.address.length === 0) &&
                            <Stack backgroundColor={Colors.semantic[2]} paddingX={2} paddingY={1} marginX={3}>
                                <TextError message={"Vui lòng nhập địa chỉ"} />
                            </Stack>
                        }
                    </Stack>
                    <Stack paddingX={3}>
                        <Text style={styles.txtLabel}>Email nhận hóa đơn</Text>
                        <Input clearButtonMode="while-editing" variant={'underlined'}
                            placeholder="Nhập email nhận hóa đơn điện tử"
                            style={styles.txtTitleBold}
                            defaultValue={create.email}
                            onChangeText={(value) => create.email = value}
                        />
                        {isValidate && (!create?.email || create.email.length === 0) &&
                            <Stack backgroundColor={Colors.semantic[2]} paddingX={2} paddingY={1} marginX={3}>
                                <TextError message={"Vui lòng nhập email nhận hóa đơn"} />
                            </Stack>
                        }
                    </Stack>
                    <Stack paddingX={3}>
                        <Text style={styles.txtLabel}>Tên người mua</Text>
                        <Input clearButtonMode="while-editing" variant={'underlined'}
                            placeholder="Nhập người mua"
                            style={styles.txtTitleBold}
                            defaultValue={create.buyer_name}
                            onChangeText={(value) => create.buyer_name = value}
                        />
                        {isValidate && (!create?.buyer_name || create.buyer_name.length === 0) &&
                            <Stack backgroundColor={Colors.semantic[2]} paddingX={2} paddingY={1} marginX={3}>
                                <TextError message={"Vui lòng nhập tên người mua"} />
                            </Stack>
                        }
                    </Stack>
                    <Stack paddingX={3}>
                        <Text style={styles.txtLabel}>Số điện thoại người mua</Text>
                        <Input clearButtonMode="while-editing" variant={'underlined'}
                            placeholder="Nhập số điện thoại"
                            style={styles.txtTitleBold}
                            defaultValue={create.phone_number}
                            onChangeText={(value) => create.phone_number = value}
                        />
                        {isValidate && (!create?.phone_number || create.phone_number.length === 0) &&
                            <Stack backgroundColor={Colors.semantic[2]} padding={1} marginX={3}>
                                <TextError message={"Vui lòng nhập số điện thoại"} />
                            </Stack>
                        }
                    </Stack>
                </Stack>
                <TouchableOpacity style={styles.btnMenu2}
                    activeOpacity={0.8}
                    onPress={() => create.is_default = !create.is_default}
                >
                    <Icon name={create.is_default ? "checkbox" : "square-outline"} size={20} style={{ marginRight: 8 }} />
                    <Text style={styles.txtTitleBold}>Sử dụng làm địa chỉ mặc định</Text>
                </TouchableOpacity>
            </KeyboardAwareScrollView>
            {!keyboardStatus &&
                <TouchableOpacity style={styles.btnSubmit} onPress={data ? onUpdate : onSubmit}>
                    <Text style={styles.txtSubmit}>Xác nhận</Text>
                </TouchableOpacity>
            }
        </View>
    );
})