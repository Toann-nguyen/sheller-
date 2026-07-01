import { Colors, fontStyles } from "app-assets";
import { BaseInput2, ButtonBase, TextError } from "app-component";
import { UserAPI } from "core-server";
import { observer } from "mobx-react";
import { Stack } from "native-base";
import React, { useState } from "react";
import { LayoutAnimation, Text, TouchableOpacity } from "react-native";
import { uiService } from "../../services/UIService";
export class UpdatePasswordUC {
    constructor(private id: number) {

    }
    async process() {
        const response = uiService.showModal((resolve, reject) =>
            <UpdatePassword
                resolve={resolve}
                id={this.id}
            />);
        return response;
    }
}

interface IProps {
    resolve: (item: any) => void;
    id: number;
}
export const UpdatePassword = observer(({ id, resolve }: IProps) => {
    const [oldPass, setOldPass] = useState<string>();
    const [newPass, setnewPass] = useState<string>();
    const [confirmPass, setConfrimPass] = useState<string>();
    const [error, setError] = useState<string>();
    const [errorNewPass, setErrorNewPass] = useState<string>();
    const [errorConfirmPass, setErrorConfirmPass] = useState<string>();

    const onValidate = () => {
        setError(undefined)
        setErrorNewPass(undefined)
        setErrorConfirmPass(undefined)
        if (!oldPass || oldPass.trim().length === 0) {
            setError('Vui lòng nhập mật khẩu cũ')
            return false;
        }

        if (!newPass || newPass.trim().length === 0) {
            setErrorNewPass('Vui lòng nhập mật khẩu mới')
            return false;
        }
        if (!/^(?=.*[A-Z]).{8,200}$/.test(newPass)) {
            setErrorNewPass('Vui lòng nhập đúng định dạng')
            return false;
        }

        if (newPass !== confirmPass) {
            setErrorConfirmPass('Vui lòng nhập đúng mật khẩu mới')
            return false;
        }

        return true;
    }

    const onSubmit = async () => {
        LayoutAnimation.easeInEaseOut();
        if (!onValidate()) {
            return;
        }
        let param = {
            old_password: oldPass,
            password: newPass,
            password_confirmation: confirmPass
        }
        const res = await UserAPI.updatePasssword(id, param)
        if (res.Status) {
            resolve(res.Data.data);
        } else {
            setError(res.Message)
        }
    }

    return (
        <TouchableOpacity style={{ justifyContent: 'center', alignItems: 'center', backgroundColor: "rgba(0,0,0,0.3)", zIndex: 9999, flex: 1, paddingHorizontal: 20 }}
            activeOpacity={1} onPress={() => resolve(undefined)}
        >
            <TouchableOpacity activeOpacity={1} style={{ width: "100%" }}>
                <Stack shadow={3} backgroundColor={"#fff"} width="100%" borderRadius={4} p={3} space={3}>
                    <Stack justifyContent={"center"} alignItems="center" space={1}>
                        <Text style={fontStyles.titleLarge}>Đổi mật khẩu mới</Text>
                        <Text style={[fontStyles.sub, { textAlign: 'center' }]}>Mật khẩu mới cần ít nhất 8 ký tự, bao gồm số, chữ thường và chữ in hoa</Text>
                    </Stack>
                    <Stack space={3}>
                        <Stack space={1}>
                            <Text style={fontStyles.title}>Mật khẩu cũ</Text>
                            <BaseInput2
                                secureText
                                placeholder='Nhập mật khẩu cũ'
                                value={oldPass}
                                onChangeText={(value) => setOldPass(value)}
                                containerStyle={{ margin: 0, marginHorizontal: 0, borderBottomWidth: 1, borderBottomColor: Colors.background2[2] }}
                                viewInputStyle={{ height: 40, paddingHorizontal: 0, backgroundColor: '#fff', }}
                            />
                            <TextError message={error} />
                        </Stack>

                        <Stack space={1}>
                            <Text style={fontStyles.title}>Mật khẩu mới</Text>
                            <BaseInput2
                                secureText
                                placeholder="Nhập mật khẩu mới"
                                value={newPass}
                                onChangeText={(value) => setnewPass(value)}
                                containerStyle={{ margin: 0, marginHorizontal: 0, borderBottomWidth: 1, borderBottomColor: Colors.background2[2] }}
                                viewInputStyle={{ height: 40, paddingHorizontal: 0, backgroundColor: '#fff', }}
                            />
                            <TextError message={errorNewPass} />
                        </Stack>
                        <Stack space={1}>
                            <Text style={fontStyles.title}>Xác nhận mật khẩu mới</Text>
                            <BaseInput2
                                secureText
                                placeholder="Nhập lại mật khẩu mới"
                                value={confirmPass}
                                onChangeText={(value) => setConfrimPass(value)}
                                containerStyle={{ margin: 0, marginHorizontal: 0, borderBottomWidth: 1, borderBottomColor: Colors.background2[2] }}
                                viewInputStyle={{ height: 40, paddingHorizontal: 0, backgroundColor: '#fff', }}
                            />
                            <TextError message={errorConfirmPass} />
                        </Stack>
                    </Stack>
                    <ButtonBase label="Xác nhận"
                        template="PRIMARY"
                        onPress={onSubmit}
                    />
                </Stack>
            </TouchableOpacity>
        </TouchableOpacity>
    )
})