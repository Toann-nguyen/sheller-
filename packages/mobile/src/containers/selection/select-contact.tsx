import { Colors, fontStyles } from "app-assets";
import { Default, IconBase } from "app-component";
import { hitSlop } from "core-assets";
import { ContactAPI } from "core-server";
import { observer } from "mobx-react";
import { Input, Stack } from "native-base";
import React, { useState } from "react";
import { Alert, Text, TouchableOpacity, View } from "react-native";
import { KeyboardAwareScrollView } from "react-native-keyboard-aware-scroll-view";
import ReactNativeModal from "react-native-modal";
import Icon from "react-native-vector-icons/Ionicons";
import { uiService } from "../../services/UIService";
import { ListContactSelect } from "../bag/add-new-bag";
export class SelectContactlUC {
    constructor(private isCreate?: boolean) {

    }
    async process() {
        const response = uiService.showModal((resolve, reject) =>
            <ListContact
                resolve={resolve}
                isCreate={this.isCreate}
            />);
        return response;
    }
}
interface IProps {
    resolve: (item: any) => void;
    isCreate?: boolean;
}
export const ListContact = observer(({ isCreate, resolve }: IProps) => {
    const [isAddBag, setVisibleBag] = useState<boolean>(false)

    const [firstName, setFirstName] = React.useState<string>();
    const [phone, setPhone] = React.useState<string>();
    const [email, setEmail] = React.useState<string>();

    const onCreateBag = async () => {
        if (!firstName && (!email || !phone)) {
            Alert.alert('Thông báo', 'Vui lòng chọn nhập thông tin khách hàng')
            return;
        }
        let res = await ContactAPI.createContact({
            phone_number: phone,
            email: email,
            firstname: firstName,
        })
        if (res.Status) {
            resolve(res.Data.data)
        }
    }
    const renderRightButton = () => {
        return <TouchableOpacity
            onPress={() => setVisibleBag(true)}
            hitSlop={hitSlop}>
            <Icon name="add" size={24} color={Colors.primary[1]} />
        </TouchableOpacity>
    }

    return (
        <View style={{ flex: 1, backgroundColor: 'white' }}>
            <Default leftButton onPressLeft={() => resolve(undefined)} title="Mua hàng cho" rightButton={isCreate ? renderRightButton : undefined} />
            <ListContactSelect onSelect={(item) => resolve(item)} />
            <ReactNativeModal isVisible={isAddBag}
                animationIn="slideInUp"
                animationOut="slideOutDown"
                style={{ padding: 0, margin: 0, justifyContent: 'flex-end', alignItems: 'flex-end' }}
                onBackdropPress={() => setVisibleBag(false)}
                onBackButtonPress={() => setVisibleBag(false)}>
                <View style={{ width: "100%", height: 500, backgroundColor: '#fff', borderTopRightRadius: 16, borderTopLeftRadius: 16 }}>
                    <Stack alignItems={"center"} justifyContent="space-between" flexDirection={"row"} p={3} py={4}>
                        <View style={{ width: 50, }}>
                            <TouchableOpacity onPress={() => setVisibleBag(false)}>
                                <Icon name="close" size={24} />
                            </TouchableOpacity>
                        </View>
                        <Stack flexDirection={"row"} alignItems="center">
                            <IconBase name="multicart-outline" size={24} color={Colors.neutral[1]} />
                            <Text style={[fontStyles.titleLarge, { marginLeft: 4 }]}>Thêm khách hàng</Text>
                        </Stack>
                        <View style={{ width: 50, alignItems: 'flex-end' }}>
                        </View>
                    </Stack>
                    <KeyboardAwareScrollView contentContainerStyle={{ paddingHorizontal: 12, }}>
                        <Stack space={3}>
                            <Stack>
                                <Stack flexDirection={"row"} justifyContent="space-between">
                                    <Stack flexDirection={'row'} alignItems="center">
                                        <Text style={fontStyles.txtNeutral2}>Tên khách hàng</Text>
                                    </Stack>
                                </Stack>
                                <Input variant={'underlined'}
                                    placeholder="Nhập tên khách hàng"
                                    autoCorrect={false}
                                    onChangeText={(value) => setFirstName(value)}
                                    value={firstName}
                                />
                            </Stack>
                            <Stack>
                                <Stack flexDirection={'row'}>
                                    <Text style={fontStyles.txtNeutral2}>Số điện thoại</Text>
                                </Stack>
                                <Input
                                    variant={'underlined'}
                                    placeholder="Nhập số điện thoại"
                                    autoCorrect={false}
                                    onChangeText={(value) => setPhone(value)}
                                    value={phone}
                                />
                            </Stack>
                            <Stack>
                                <Stack flexDirection={'row'}>
                                    <Text style={fontStyles.txtNeutral2}>Email</Text>
                                </Stack>
                                <Input
                                    variant={'underlined'}
                                    placeholder="Nhập email"
                                    autoCorrect={false}
                                    onChangeText={(value) => setEmail(value)}
                                    value={email}
                                />
                            </Stack>
                        </Stack>
                        <Stack flexDirection={'row'} flex={1} justifyContent="space-between" marginTop={6}>
                            <TouchableOpacity
                                style={{
                                    height: 32, width: '48%', borderWidth: 1, borderRadius: 4,
                                    borderColor: Colors.neutral[2],
                                    justifyContent: 'center', alignItems: 'center'
                                }}>
                                <Text style={fontStyles.sub}>Hủy bỏ</Text>
                            </TouchableOpacity>
                            <TouchableOpacity
                                onPress={onCreateBag}
                                style={{
                                    height: 32, width: '48%',
                                    borderRadius: 4,
                                    justifyContent: 'center', alignItems: 'center',
                                    backgroundColor: Colors.primary[1]
                                }}
                            >
                                <Text style={fontStyles.txtWhiteSub}>Thêm mới</Text>
                            </TouchableOpacity>
                        </Stack>
                    </KeyboardAwareScrollView>
                </View>
            </ReactNativeModal>
        </View>
    )


})