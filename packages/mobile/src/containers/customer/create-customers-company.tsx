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
export const CreateCustomersCompany = observer(({ customer }: IProps) => {

    return (
        <Stack space={3}>
            <TouchableOpacity>
                <Stack width={84} height={84} alignSelf="center" backgroundColor={Colors.background2[2]} borderRadius={42} justifyContent="center" alignItems={"center"}>
                    <Icon name="ios-business-outline" size={40} />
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
                <Text style={fontStyles.sub}>Công ty</Text>
                <Input variant={"underlined"} placeholder="Nhập tên công ty"
                    onChangeText={(value) => customer.company_name = value}
                    value={customer.company_name}
                />
            </Stack>
            <Stack space={1}>
                <Text style={fontStyles.sub}>Địa chỉ</Text>
                <Input variant={"underlined"} placeholder="Nhập địa chỉ công ty"
                    onChangeText={(value) => customer.company_address = value}
                    value={customer.company_address}
                />
            </Stack>
            <Stack space={1}>
                <Text style={fontStyles.sub}>MSDN</Text>
                <Input variant={"underlined"} placeholder="Nhập mã số doanh nghiệp"
                    onChangeText={(value) => customer.business_code = value}
                    value={customer.business_code}
                />
            </Stack>
            <Stack space={1}>
                <Text style={fontStyles.sub}>Số điện thoại</Text>
                <Input variant={"underlined"} placeholder="Nhập số điện thoại"
                    onChangeText={(value) => customer.company_phone_number = value}
                    value={customer.company_phone_number}
                />
            </Stack>
            <Stack space={1}>
                <Text style={fontStyles.sub}>Email</Text>
                <Input variant={"underlined"} placeholder="Nhập email"
                    onChangeText={(value) => customer.company_email = value}
                    value={customer.company_email}
                />
            </Stack>
            <Stack space={1}>
                <Text style={fontStyles.sub}>Đầu mối</Text>
                <Input variant={"underlined"} placeholder="Nhập đầu mối"
                    onChangeText={(value) => customer.name = value}
                    value={customer.name}
                />
            </Stack>
            <Stack space={1}>
                <Text style={fontStyles.sub}>Chức vụ</Text>
                <Input variant={"underlined"} placeholder="Nhập đầu chức vụ"
                    onChangeText={(value) => customer.position = value}
                    value={customer.position}
                />
            </Stack>
            <Stack space={1}>
                <Text style={fontStyles.sub}>Số điện thoại đầu mối</Text>
                <Input variant={"underlined"} placeholder="Nhập số điện thoại đầu mối"
                    onChangeText={(value) => customer.phone_number = value}
                    value={customer.phone_number}
                />
            </Stack>
            <Stack space={1}>
                <Text style={fontStyles.sub}>Email đầu mối</Text>
                <Input variant={"underlined"} placeholder="Nhập email đầu mối"
                    onChangeText={(value) => customer.email = value}
                    value={customer.email}
                />
            </Stack>
            {customer.showFullDetail &&
                <>
                    <Stack space={1}>
                        <Text style={fontStyles.sub}>Lĩnh vực</Text>
                        <Input variant={"underlined"} placeholder="Nhập lĩnh vực"
                            onChangeText={(value) => customer.business_areas = value}
                            value={customer.business_areas}
                        />
                    </Stack>
                    <Stack space={1}>
                        <Text style={fontStyles.sub}>Sản phẩm nổi bật</Text>
                        <Input variant={"underlined"} placeholder="Nhập sản phẩm nổi bật"
                            onChangeText={(value) => customer.remarkable_product = value}
                            value={customer.remarkable_product}
                        />
                    </Stack>
                    <Stack space={1}>
                        <Text style={fontStyles.sub}>Kế toán</Text>
                        <Input variant={"underlined"} placeholder="Nhập kế toán"
                            onChangeText={(value) => customer.accountant_name = value}
                            value={customer.accountant_name}
                        />
                    </Stack>
                    <Stack space={1}>
                        <Text style={fontStyles.sub}>Điện thoại kế toán</Text>
                        <Input variant={"underlined"} placeholder="Nhập điện thoại kế toán"
                            onChangeText={(value) => customer.accountant_phone_number = value}
                            value={customer.accountant_phone_number}
                        />
                    </Stack>
                    <Stack space={1}>
                        <Text style={fontStyles.sub}>Email kế toán</Text>
                        <Input variant={"underlined"} placeholder="Nhập email kế toán"
                            onChangeText={(value) => customer.accountant_name = value}
                            value={customer.accountant_name}
                        />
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