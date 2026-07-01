
import { Colors } from "app-assets";
import { Default, Hr, IconBase, TextError } from "app-component";
import { useStores } from "app-store";
import { AddressModel, TypeAddress } from "core-model";
import { ContactAPI } from "core-server";
import { observer } from "mobx-react";
import { Input, Stack, Toast } from "native-base";
import * as React from 'react';
import { DeviceEventEmitter, Keyboard, LayoutAnimation, Text, TouchableOpacity, View } from "react-native";
import { KeyboardAwareScrollView } from "react-native-keyboard-aware-scroll-view";
import Icon from "react-native-vector-icons/Ionicons";
import { SelectDistrictUC } from "../../../containers/selection/select-district";
import { SelectProvincesUC } from "../../../containers/selection/select-provinces";
import { SelectWardUC } from "../../../containers/selection/select-ward";
import styles from "./styles/order-create-edit-address";
interface IProps {
    navigation: any;
    route: any;

}
export const OrderCreateEditAddressScreen = observer(({ navigation, route }: IProps) => {
    let infoContact = route.params?.infoContact;
    let customer = route.params?.customer;

    const [create, setCreate] = React.useState<AddressModel>(new AddressModel())
    const [isValidate, setValidate] = React.useState(false);
    const { uiStore } = useStores();
    let data = route.params?.data
    let title = data ? "Sửa địa chỉ" : 'Thêm địa chỉ mới'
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
            let model = new AddressModel();
            model.fromJson(data);
            setCreate(model)
        }
    }, [data])

    const onSelectProvinces = async () => {
        const uc = new SelectProvincesUC();
        let res = await uc.process();
        if (res) {
            if (create.province_gso_id !== res.gso_id) {
                create.district_gso_id = undefined;
                create.district = undefined;
                create.ward = undefined;
                create.ward_gso_id = undefined;
            }
            create.province_gso_id = res.gso_id;
            create.province = res.name;
        }
    }

    const onSelectDistrict = async () => {
        const uc = new SelectDistrictUC(create.province_gso_id || "");
        let res = await uc.process();
        if (res) {
            create.district_gso_id = res.gso_id;
            create.district = res.name;
        }
    }

    const onSelectWard = async () => {
        const uc = new SelectWardUC(create.district_gso_id!);
        let res = await uc.process();
        if (res) {
            create.ward_gso_id = res.gso_id;
            create.ward = res.name;
        }
    }
    const onUpdate = async () => {
        if (!Validate()) {
            return
        }
        if (infoContact) {
            create.lead_id = infoContact.id;
        }
        if(customer){
            create.customer_id = customer.id;
        }
        let param: any = create;
        uiStore.showLoading();
        let res = await ContactAPI.updateAddress(param);
        uiStore.hideLoading();
        if (res.Status) {
            Toast.show({ title: "Cập nhật địa chỉ thành công", placement: "top", backgroundColor: Colors.primary[1], duration: 3000 })
            DeviceEventEmitter.emit('refreshAddress')
            navigation.goBack();
        } else {
            Toast.show({ title: res.Message, placement: "top", backgroundColor: "red.500", duration: 3000 })
        }
    }

    const onSubmit = async () => {
        if (!Validate()) {
            return
        }
        if (infoContact) {
            create.lead_id = infoContact.id;
        }
        if(customer){
            create.customer_id = customer.id;
        }
        let param: any = create;
        uiStore.showLoading();
        let res = await ContactAPI.createAddress(param);
        uiStore.hideLoading();
        if (res.Status) {
            Toast.show({ title: "Tạo địa chỉ mới thành công", placement: "top", backgroundColor: Colors.primary[1], duration: 3000 })
            DeviceEventEmitter.emit('refreshAddress')
            navigation.goBack();
        } else {
            Toast.show({ title: res.Message, placement: "top", backgroundColor: "red.500", duration: 3000 })
        }
    }

    const Validate = () => {
        setValidate(true)
        if (!create.name || create.name.length === 0) {
            return false;
        }
        if (!create.phone_number || create.phone_number.length === 0) {
            return false;
        }
        if (!create.address || create.address.length === 0) {
            return false;
        }
        if (!create.province_gso_id || create.province_gso_id.length === 0) {
            return false;
        }

        if (!create.district_gso_id || create.district_gso_id.length === 0) {
            return false;
        }
        if (!create.ward_gso_id || create.ward_gso_id.length === 0) {
            return false;
        }
        if (!create.address || create.address.length === 0) {
            return false;
        }
        if (!create.ward_gso_id || create.ward_gso_id.length === 0) {
            return false;
        }
        return true;
    }

    return (
        <View style={styles.container}>
            <Default leftButton title={title} />
            <KeyboardAwareScrollView
                contentContainerStyle={{
                    flex: 1,
                    width: '100%',
                    height: '100%',
                    paddingBottom: 100,
                }}
            >
                <Stack space={3} paddingY={3}>
                    <Stack paddingX={3}>
                        <Text style={styles.txtLabel}>Người nhận</Text>
                        <Input clearButtonMode="while-editing" variant={'underlined'}
                            placeholder="Nhập họ và tên"
                            style={styles.txtTitleBold}
                            onChangeText={(value) => create.name = value}
                            defaultValue={create.name}
                        />
                        {isValidate && (!create?.name || create.name.length === 0) &&
                            <Stack backgroundColor={Colors.semantic[2]} paddingX={2} paddingY={1} marginX={3}>
                                <TextError message={"Vui lòng nhập họ tên"} />
                            </Stack>
                        }
                    </Stack>
                    <Stack paddingX={3}>
                        <Text style={styles.txtLabel}>Sđt người nhận</Text>
                        <Input clearButtonMode="while-editing" variant={'underlined'}
                            placeholder="Nhập số điện thoại"
                            style={styles.txtTitleBold}
                            keyboardType="phone-pad"
                            onChangeText={(value) => create.phone_number = value}
                            defaultValue={create.phone_number}
                        />
                        {isValidate && (!create?.phone_number || create.phone_number.length === 0) &&
                            <Stack backgroundColor={Colors.semantic[2]} paddingX={2} paddingY={1} marginX={3}>
                                <TextError message={"Vui lòng nhập số điện thoại"} />
                            </Stack>
                        }
                    </Stack>
                    <Stack paddingX={3} style={styles.viewTitle}>
                        <Text style={styles.txtTitle}>Địa chỉ</Text>
                    </Stack>
                    <Stack paddingX={3}>
                        <TouchableOpacity style={styles.btnMenu}
                            onPress={onSelectProvinces}
                        >
                            <Text style={styles.txtItemName}>{create.province_gso_id ? create.province : "Chọn tỉnh/thành phố"}</Text>
                            <Icon name="md-chevron-forward" size={18} />
                        </TouchableOpacity>
                    </Stack>
                    {isValidate && (!create?.province_gso_id || create.province_gso_id.length === 0) &&
                        <Stack backgroundColor={Colors.semantic[2]} paddingX={2} paddingY={1} marginX={3}>
                            <TextError message={"Vui lòng chọn tỉnh/thành phố"} />
                        </Stack>
                    }
                    <Stack paddingX={3}>
                        <TouchableOpacity style={styles.btnMenu}
                            onPress={onSelectDistrict}
                            disabled={!create.province_gso_id}
                        >
                            <Text style={styles.txtItemName}>{create.district_gso_id ? create.district : "Chọn quận/huyện"}</Text>
                            <Icon name="md-chevron-forward" size={18} />
                        </TouchableOpacity>
                    </Stack>
                    {isValidate && (!create?.district_gso_id || create.district_gso_id.length === 0) &&
                        <Stack backgroundColor={Colors.semantic[2]} paddingX={2} paddingY={1} marginX={3}>
                            <TextError message={"Vui lòng chọn quận/huyện"} />
                        </Stack>
                    }
                    <Stack paddingX={3}>
                        <TouchableOpacity style={styles.btnMenu}
                            onPress={onSelectWard}
                            disabled={!create.district_gso_id}
                        >
                            <Text style={styles.txtItemName}>{create.ward_gso_id ? create.ward : "Chọn xã/phường"}</Text>
                            <Icon name="md-chevron-forward" size={18} />
                        </TouchableOpacity>
                    </Stack>
                    {isValidate && (!create?.ward_gso_id || create.ward_gso_id.length === 0) &&
                        <Stack backgroundColor={Colors.semantic[2]} paddingX={2} paddingY={1} marginX={3}>
                            <TextError message={"Vui lòng chọn xã/phường"} />
                        </Stack>
                    }
                    <Stack>
                        <Input clearButtonMode="while-editing" variant={'unstyled'}
                            placeholder="Nhập địa chỉ (số nhà, đường, ngõ, hẻm)"
                            style={styles.txtTitleBold}
                            onChangeText={(value) => create.address = value}
                            defaultValue={create.address}
                        />
                        {isValidate && (!create?.district_gso_id || create.district_gso_id.length === 0) &&
                            <Stack backgroundColor={Colors.semantic[2]} paddingX={2} paddingY={1} marginX={3}>
                                <TextError message={"Vui lòng nhập địa chỉ"} />
                            </Stack>
                        }
                    </Stack>

                    <Stack paddingX={3} style={styles.viewTitle}>
                        <Text style={styles.txtTitle}>Cài đặt</Text>
                    </Stack>
                    <Stack paddingX={3} flexDirection={"row"} justifyContent="space-between" alignItems={"center"}>
                        <Text style={styles.txtTitleBold}>Chọn loại địa chỉ</Text>
                        <Stack flexDirection={"row"}>
                            <TouchableOpacity style={create.type === TypeAddress.HOME ? styles.btnSettingActive : styles.btnSetting}
                                onPress={() => { create.type = TypeAddress.HOME }}
                            >
                                <IconBase name="home-outline" size={18} color={create.type === TypeAddress.HOME ? Colors.primary[1] : Colors.neutral[2]} />
                                <Text style={[styles.txtSub, create.type === TypeAddress.HOME && { color: Colors.primary[1] }]}>Nhà riêng</Text>
                            </TouchableOpacity>
                            <TouchableOpacity style={create.type === TypeAddress.OFFICE ? styles.btnSettingActive : styles.btnSetting}
                                onPress={() => { create.type = TypeAddress.OFFICE }}
                            >
                                <IconBase name="building-outline" size={18} color={create.type === TypeAddress.OFFICE ? Colors.primary[1] : Colors.neutral[2]} />
                                <Text style={[styles.txtSub, create.type === TypeAddress.OFFICE && { color: Colors.primary[1] }]}>Văn phòng</Text>
                            </TouchableOpacity>
                        </Stack>
                    </Stack>
                </Stack>
                <Hr style={{ height: 8, backgroundColor: Colors.background2[1] }} />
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