import { Colors, fontStyles, Images } from "app-assets";
import { ButtonBase, Default, RadioSelect, TextError } from "app-component";
import { useStores } from "app-store";
import { isEmail, isEmpty } from "class-validator";
import { ProfileModel } from "core-model";
import { UserAPI } from "core-server";
import { useCoreStores } from "core-store";
import { observer } from "mobx-react";
import { Input, Stack, Toast } from "native-base";
import * as React from 'react';
import { Image, ScrollView, Text, TouchableOpacity, View } from "react-native";
import ImageResizer from "react-native-image-resizer";
import Icon from 'react-native-vector-icons/Ionicons';
import { SelectPictureUC } from "../../../containers/selection/select-picture";
import { UpdatePasswordUC } from "../../../containers/selection/update-password";
import styles from "./styles/settings-phone";
interface IProps {
    navigation: any
}
export const UpdateProfileScreen = observer(({ navigation }: IProps) => {
    const [user] = React.useState<ProfileModel>(new ProfileModel())
    const { uiStore } = useStores()
    const { sessionStore } = useCoreStores()
    React.useMemo(async () => {
        user.fromJson(sessionStore.profile!)
    }, [])

    async function resizeImage(uri: any, quality: number = 100) {
        const response = await ImageResizer.createResizedImage(uri, 1024, 1024, 'JPEG', quality, 0)
        return response;
    }

    const onSelectAvatar = async () => {
        const uc = new SelectPictureUC()
        let res = await uc.process();
        if (res) {
            let image = res.assets[0];
            image.mime = "image/jpeg";
            image.name = image.fileName;
            image.type = image?.type || image?.mime;
            let resResize = await resizeImage(image.uri, 30);
            user.avatar = {
                uri: resResize.uri,
                name: resResize.name,
                type: image.type
            };

            user.avatarUri = res.assets[0].uri;
        }
    }

    const validate = () => {
        user.errors = {};
        if (isEmpty(user.fullname)) {
            user.errors.fullname = 'Vui lòng họ tên';
            return false;
        }
        if (isEmpty(user.phone_number)) {
            user.errors.phone_number = 'Vui lòng số điện thoại';
            return false;
        }
        if (user.email && !isEmail(user.email)) {
            user.errors.email = 'Vui lòng nhầm đúng định dạng email';
            return false;
        }
        return true;
    }

    const onSubmit = async () => {
        if (!validate()) {
            return;
        }
        uiStore.showLoading();
        const res = await UserAPI.updateProfile(user);
        if (res.Status) {
            sessionStore.profile = res.Data.data;
            Toast.show({ title: "Cập nhật tài khoản thành công", placement: "top", backgroundColor: Colors.primary[1], duration: 3000 })
        } else {
            Toast.show({ title: res.Message, placement: "top", backgroundColor: "red.500", duration: 3000 })
        }
        uiStore.hideLoading();
    }

    const onChangePassword = async () => {
        let uc = new UpdatePasswordUC(user.id!)
        let res = await uc.process();
    }

    return (
        <View style={styles.container}>
            <Default title="Tài khoản và mật khẩu" leftButton />
            <ScrollView>
                <Stack alignSelf={"center"} p={4}>
                    <TouchableOpacity onPress={() => onSelectAvatar()}>
                        <Image source={user?.avatarUri ? { uri: user?.avatarUri } : Images.defaultAvatar} style={{ width: 120, height: 120, borderRadius: 60, }} />
                        <View style={{
                            position: 'absolute', right: 0, bottom: 0, width: 20, height: 20, borderRadius: 10,
                            backgroundColor: "rgba(0,0,0,0.5)", justifyContent: 'center', alignItems: 'center'
                        }}>
                            <Icon name="camera-outline" size={14} color="#fff" />
                        </View>
                    </TouchableOpacity>
                </Stack>
                <Stack space={4} p={3}>
                    <Stack>
                        <Text style={fontStyles.txtNeutral2}>Họ tên</Text>
                        <Input variant={'underlined'} placeholder="Nhập họ và tên" value={user.fullname}
                            onChangeText={(value) => user.fullname = value}
                        />
                        {user.errors?.fullname &&
                            <Stack marginTop={1}>
                                <TextError message={user.errors?.fullname} />
                            </Stack>
                        }
                    </Stack>
                    <Stack>
                        <Text style={fontStyles.txtNeutral2}>Điện thoại</Text>
                        <Input variant={'underlined'} placeholder="Nhập số điện thoại" value={user.phone_number}
                            onChangeText={(value) => user.phone_number = value}
                        />
                        {user.errors?.phone_number &&
                            <Stack marginTop={1}>
                                <TextError message={user.errors?.phone_number} />
                            </Stack>
                        }
                    </Stack>
                    <Stack>
                        <Text style={fontStyles.txtNeutral2}>Email</Text>
                        <Input variant={'underlined'} placeholder="Nhập email" value={user.email}
                            onChangeText={(value) => user.email = value}
                        />
                        {user.errors?.email &&
                            <Stack marginTop={1}>
                                <TextError message={user.errors?.email} />
                            </Stack>
                        }
                    </Stack>
                    <Stack>
                        <Text style={fontStyles.txtNeutral2}>Giới tính</Text>
                        <Stack flexDirection={"row"}>
                            <RadioSelect
                                onPress={() => { user.gender = 1; }}
                                label="Nam"
                                isChecked={user.gender === 1}
                            />
                            <Stack width={6} />
                            <RadioSelect
                                isChecked={user.gender === 2}
                                onPress={() => { user.gender = 2; }}
                                label="Nữ" />
                            <Stack width={6} />
                            <RadioSelect
                                isChecked={user.gender === 3}
                                onPress={() => { user.gender = 3; }}
                                label="Khác" />
                        </Stack>
                    </Stack>
                    <Stack>
                        <Text style={fontStyles.txtNeutral2}>Địa chỉ</Text>
                        <Input variant={'underlined'} placeholder="Nhập địa chỉ" value={user.address}
                            onChangeText={(value) => user.address = value}
                        />
                    </Stack>
                </Stack>
                <TouchableOpacity onPress={onChangePassword} style={{ margin: 12 }}>
                    <Text style={fontStyles.primary}>Đổi mật khẩu</Text>
                </TouchableOpacity>

            </ScrollView>
            <Stack position={'absolute'} left={0} right={0} bottom={0} p={3} paddingBottom={5} backgroundColor="#fff" shadow={3}>
                <ButtonBase label="Cập nhật" template="PRIMARY" onPress={onSubmit} />
            </Stack>
        </View>
    );
})