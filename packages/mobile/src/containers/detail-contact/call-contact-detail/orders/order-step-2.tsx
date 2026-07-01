import { Colors } from "app-assets";
import { isNullOrEmpty } from "app-common";
import { Hr, TextIcon } from "app-component";
import { CreateOrderProvider } from "core-modules";
import { observer } from 'mobx-react';
import { Checkbox, Input, Radio, Stack } from "native-base";
import * as React from 'react';
import { StyleSheet, Text, View } from "react-native";
import Icon from "react-native-vector-icons/Ionicons";
interface IProps {
    provider: CreateOrderProvider;
}
export const OrderStep2 = observer(({ provider }: IProps) => {
    const [openProduct, setOpenSelectProduct] = React.useState<boolean>(false);
    const [, forceUpdate] = React.useReducer(x => x + 1, 0);


    return (
        <View>
            <Stack space={2} paddingY={4}>
                <Text style={{ fontSize: 16, fontWeight: '600' }}>Thông tin người mua hàng:</Text>
                <TextIcon
                    icon="person"
                    text={provider.order.buyer_name!}
                    textStyle={{ fontSize: 12 }}
                    iconStyle={{ fontSize: 14 }}
                />
                <TextIcon
                    icon="call"
                    text={provider.order.buyer_phone_number!}
                    textStyle={{ fontSize: 12 }}
                    iconStyle={{ fontSize: 14 }}
                />
                <TextIcon
                    icon="mail"
                    text={provider.order.buyer_email!}
                    textStyle={{ fontSize: 12 }}
                    iconStyle={{ fontSize: 14 }}
                />
                <TextIcon
                    icon="pin"
                    text={provider.order.buyer_address || 'Không có dữ liệu'}
                    textStyle={{ fontSize: 12 }}
                    iconStyle={{ fontSize: 14 }}
                />
            </Stack>
            <Hr />
            <Stack space={2} paddingY={4}>
                <View style={{ flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center' }}>
                    <Text style={{ fontSize: 16, fontWeight: '600' }}>TT người nhận hàng:</Text>
                    <Checkbox value={""}
                        isChecked={provider.shipping_is_buyer}
                        onChange={() => {
                            provider.shipping_is_buyer = !provider.shipping_is_buyer
                            forceUpdate();
                        }}
                        color={Colors.background.Base}
                        style={{ width: 15, height: 15 }}>
                        <Text style={{ fontSize: 12 }}>
                            Người nhận là người mua
                        </Text>
                    </Checkbox>
                </View>
                <Stack flexDirection={'row'} alignItems="center">
                    <Icon name="person" size={14} />
                    <Text style={{ marginLeft: 4 }}>Họ tên</Text>
                </Stack>
                <Input
                    placeholder="Nhập họ tên"
                    borderColor={isNullOrEmpty(provider.order.shipping_to_name) ? 'red.500' : 'gray.500'}
                    onChangeText={(value) => {
                        provider.order.shipping_to_name = value;
                        forceUpdate();
                    }}>
                    {provider.order.shipping_to_name}
                </Input>
                <Stack flexDirection={'row'} alignItems="center">
                    <Icon name="call" size={14} />
                    <Text style={{ marginLeft: 4 }}>Số điện thoại</Text>
                </Stack>
                <Input keyboardType="phone-pad"
                    borderColor={isNullOrEmpty(provider.order.shipping_to_phone_number) ? 'red.500' : 'gray.500'}
                    placeholder="Nhập số điện thoại"
                    onChangeText={(value) => {
                        provider.order.shipping_to_phone_number = value;
                        forceUpdate();
                    }}>

                    {provider.order.shipping_to_phone_number}
                </Input>
                <Stack flexDirection={'row'} alignItems="center">
                    <Icon name="mail" size={14} />
                    <Text style={{ marginLeft: 4 }}>Email</Text>
                </Stack>
                <Input keyboardType="email-address"
                    borderColor={isNullOrEmpty(provider.order.shipping_to_email) ? 'red.500' : 'gray.500'}
                    placeholder="Nhập email"
                    onChangeText={(value) => {
                        provider.order.shipping_to_email = value;
                        forceUpdate();
                    }}>

                    {provider.order.shipping_to_email}
                </Input>
                <Stack flexDirection={'row'} alignItems="center">
                    <Icon name="pin" size={14} />
                    <Text style={{ marginLeft: 4 }}>Địa chỉ</Text>
                </Stack>
                <Input onChangeText={(value) => {
                    provider.order.shipping_to_address = value;
                    forceUpdate();
                }}
                    placeholder="Nhập địa chỉ"
                    borderColor={isNullOrEmpty(provider.order.shipping_to_address) ? 'red.500' : 'gray.500'}
                >

                    {provider.order.shipping_to_address}
                </Input>
            </Stack>
            <Stack space={2} paddingY={4}>
                <View style={{ flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center' }}>
                    <Text style={{ fontSize: 16, fontWeight: '600' }}>Thông tin vận chuyển:</Text>
                    <Checkbox value={""}
                        isChecked={provider.order.is_receive_at_store}
                        onChange={() => provider.order.is_receive_at_store = !provider.order.is_receive_at_store}
                        color={Colors.background.Base}
                        style={{ width: 15, height: 15 }}>
                        <Text style={{ fontSize: 12 }}>
                            Nhận hàng tại của hàng
                        </Text>
                    </Checkbox>
                </View>
                <Radio.Group name="exampleGroup" defaultValue="1"
                    onChange={(value) => {
                        if (value === '1')
                            provider.order.is_free_ship = false;
                        else
                            provider.order.is_free_ship = true;
                    }}
                    accessibilityLabel="pick a size">
                    <Stack direction={"row"} space={4} alignItems='center'>
                        <Text style={{ fontSize: 12 }}>Người trả phí vận chuyển:</Text>
                        <Radio value="1" size="sm" my={1} fontSize={12}>
                            Người bán
                        </Radio>
                        <Radio value="2" size="sm" my={1} fontSize={12}>
                            Người mua
                        </Radio>
                    </Stack>
                </Radio.Group>
                <Text style={{ fontSize: 12 }}>
                    Chọn đối tác vận chuyển:
                </Text>

            </Stack>

        </View>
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