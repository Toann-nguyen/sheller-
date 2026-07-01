import { Colors, fontStyles } from "app-assets";
import { RadioSelect } from "app-component";
import { CustomerModel } from "core-model";
import { observer } from "mobx-react";
import { Input, Row, Stack } from "native-base";
import * as React from 'react';
import { LayoutAnimation, Text, TouchableOpacity } from "react-native";
import Icon from "react-native-vector-icons/Ionicons";

interface IProps {
    customer: CustomerModel
}
export const CreateCustomersPersonal = observer(({ customer }: IProps) => {

    return (
        <Stack space={3}>
            <TouchableOpacity>
                <Stack width={84} height={84} alignSelf="center" backgroundColor={Colors.background2[2]} borderRadius={42} justifyContent="center" alignItems={"center"}>
                    <Icon name="person-outline" size={40} />
                    <Stack width={6} height={6} position="absolute" borderRadius={12} backgroundColor={Colors.neutral[4]} justifyContent="center"
                        alignItems={"center"} bottom={0} right={0}
                    >
                        <Icon name="ios-image-outline" size={14} />
                    </Stack>
                </Stack>
            </TouchableOpacity>
            <Row justifyContent={"space-between"}>
                <Text style={fontStyles.txtNormal}>Loại khách hàng:</Text>
                <RadioSelect label="Doanh nghiệp" isChecked={customer.type === true}
                    onPress={() => {
                        LayoutAnimation.easeInEaseOut()
                        customer.type = true
                    }}
                />
                <RadioSelect label="Cá nhân" isChecked={customer.type === false}
                    onPress={() => {
                        LayoutAnimation.easeInEaseOut()
                        customer.type = false
                    }}
                />
            </Row>
            <Stack space={1}>
                <Text style={fontStyles.sub}>Tên khách hàng</Text>
                <Input variant={"underlined"} placeholder="Nhập tên khách hàng"
                    onChangeText={(value) => customer.name = value}
                    value={customer.name}
                />
            </Stack>
            <Stack space={1}>
                <Text style={fontStyles.sub}>Địa chỉ</Text>
                <Input variant={"underlined"} placeholder="Nhập địa chỉ"
                    onChangeText={(value) => customer.address = value}
                    value={customer.address}
                />
            </Stack>
            <Stack space={1}>
                <Text style={fontStyles.sub}>Số điện thoại</Text>
                <Input variant={"underlined"} placeholder="Nhập số điện thoại"
                    onChangeText={(value) => customer.phone_number = value}
                    value={customer.phone_number}
                />
            </Stack>
            <Stack space={1}>
                <Text style={fontStyles.sub}>Email</Text>
                <Input variant={"underlined"} placeholder="Nhập email"
                    onChangeText={(value) => customer.email = value}
                    value={customer.email}
                />
            </Stack>
            {customer.showFullDetail &&
                <>
                    <Stack space={1}>
                        <Text style={fontStyles.sub}>Giới tính</Text>
                        <Row space={8}>
                            <RadioSelect label="Nam"
                                isChecked={customer.gender === 1}
                                onPress={() => customer.gender = 1}
                            />
                            <RadioSelect label="Nữ"
                                isChecked={customer.gender === 0}
                                onPress={() => customer.gender = 0}
                            />
                            <RadioSelect label="Khác"
                                isChecked={customer.gender === 2}
                                onPress={() => customer.gender = 2}
                            />
                        </Row>
                    </Stack>
                    <Stack space={1}>
                        <Text style={fontStyles.sub}>Ngôn ngữ</Text>
                        <Row space={8}>
                            <RadioSelect label="Tiếng Việt"
                                isChecked={customer.language === 1}
                                onPress={() => customer.language = 1}
                            />
                            <RadioSelect label="Tiếng Anh"
                                isChecked={customer.language === 2}
                                onPress={() => customer.language = 2}
                            />
                            <RadioSelect label="Tiếng Nhật"
                                isChecked={customer.language === 3}
                                onPress={() => customer.language = 3}
                            />
                        </Row>
                    </Stack>
                    <Stack space={1}>
                        <Text style={fontStyles.sub}>Ghi chú</Text>
                        <Input variant={"underlined"} placeholder="Nhập ghi chú"
                            onChangeText={(value) => customer.note = value}
                            value={customer.note}
                        />
                    </Stack>
                </>
            }
            {customer.showFullDetail ?
                <TouchableOpacity style={{ alignSelf: 'center' }}
                    onPress={() => {
                        LayoutAnimation.easeInEaseOut()
                        customer.showFullDetail = false
                    }}
                >
                    <Row>
                        <Text style={{ color: Colors.primary[1] }}>Thu gọn</Text>
                        <Icon name="ios-chevron-up-outline" size={18} color={Colors.primary[1]} />
                    </Row>
                </TouchableOpacity>
                :
                <TouchableOpacity style={{ alignSelf: 'center' }}
                    onPress={() => {
                        LayoutAnimation.easeInEaseOut()
                        customer.showFullDetail = true
                    }}
                >
                    <Row>
                        <Text style={{ color: Colors.primary[1] }}>Chi tiết</Text>
                        <Icon name="ios-chevron-down-outline" size={18} color={Colors.primary[1]} />
                    </Row>
                </TouchableOpacity>
            }
        </Stack>
    );
})