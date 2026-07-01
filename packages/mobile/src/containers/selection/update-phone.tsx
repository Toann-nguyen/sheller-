import { fontStyles } from "app-assets";
import { ButtonBase, TextError } from "app-component";
import { hitSlop } from "core-assets";
import { validatePhoneNumber } from "core-common";
import { ContactModel, CustomerModel } from "core-model";
import { ContactAPI, CustomerAPI } from "core-server";
import { observer } from "mobx-react";
import { Input, Row, Stack } from "native-base";
import React, { useState } from "react";
import { LayoutAnimation, Text, TouchableOpacity } from "react-native";
import Icon from "react-native-vector-icons/Feather";
import { uiService } from "../../services/UIService";
export class UpdatePhoneContactUC {
    constructor(private detail?: ContactModel | CustomerModel, private isCustomer?: boolean) {

    }
    async process() {
        const response = uiService.showModal((resolve, reject) =>
            <UpdatePhone
                resolve={resolve}
                detail={this.detail}
                isCustomer={this.isCustomer}
            />);
        return response;
    }
}

interface IProps {
    resolve: (item: any) => void;
    detail?: ContactModel | CustomerModel;
    isCustomer?: boolean;
}
export const UpdatePhone = observer(({ resolve, detail, isCustomer }: IProps) => {
    const [phones, setPhones] = useState<string[]>([]);
    const [addPhone, setAddPhone] = useState<boolean>();

    const onSubmit = async () => {
        if (isCustomer) {
            const res = await CustomerAPI.updateCustomer(detail?.id!, {
                ...detail,
                phone_list: phones
            })
            resolve(res.Data.data);
        }
        else {
            const res = await ContactAPI.updateContact(detail?.id!, {
                ...detail,
                phone_list: phones
            })
            resolve(res.Data.data);
        }
    }

    return (
        <TouchableOpacity style={{ backgroundColor: 'rgba(0,0,0,0.5)', justifyContent: 'center', alignItems: 'center', zIndex: 9999, flex: 1, paddingHorizontal: 20 }}
            activeOpacity={1} onPress={() => resolve(undefined)}
        >
            <TouchableOpacity activeOpacity={1} style={{ width: "100%" }}>
                <Stack shadow={3} backgroundColor={"#fff"} width="100%" borderRadius={4} p={3} space={3}>
                    <Stack justifyContent={"center"} alignItems="center" space={1}>
                        <Text style={fontStyles.titleLarge}>Cập nhật thông tin</Text>
                        <Text style={fontStyles.sub}>Tài khoản chưa có số điện thoại!</Text>
                    </Stack>
                    <Stack space={3}>
                        {phones.map((item, index) =>
                            <InputUpdatePhone
                                phone={item}
                                onDelete={() => {
                                    const newPhones = [...phones];
                                    newPhones.splice(index, 1);
                                    setPhones(newPhones);
                                }}
                                onUpdate={(value) => {
                                    const newPhones = [...phones];
                                    newPhones[index] = value;
                                    setPhones(newPhones);
                                }}
                                key={index}
                            />
                        )}
                        {phones.length > 0 && !addPhone &&
                            <TouchableOpacity
                                onPress={() => setAddPhone(true)}
                            >
                                <Text style={fontStyles.txtBlue}>Thêm</Text>
                            </TouchableOpacity>
                        }
                        {(phones.length === 0 || addPhone) &&
                            <InputPhone phones={phones}
                                setPhones={setPhones}
                                hideAddPhone={() => setAddPhone(false)}
                            />

                        }
                    </Stack>
                    <ButtonBase label="Cập nhật"
                        template="PRIMARY"
                        onPress={onSubmit}
                    />
                </Stack>
            </TouchableOpacity>
        </TouchableOpacity >
    )
})

const InputUpdatePhone = ({ phone, onDelete, onUpdate }) => {
    const [isEdit, setIsEdit] = useState<boolean>(false);
    const inputRef = React.useRef<any>(null);
    const [errorPhone, setErrorPhone] = useState<string>('');

    const onBlur = (value) => {
        if (value.nativeEvent.text.trim().length === 0) {
            setIsEdit(false);
            return;
        }

        if (!validatePhoneNumber(value.nativeEvent.text)) {
            inputRef.current.focus();
            setErrorPhone("Số điện thoại không hợp lệ")
            return;
        }
        setIsEdit(false);
        onUpdate(value.nativeEvent.text);
    }

    return (
        !isEdit ?
            <Row alignItems={"center"} space={1} justifyContent={"space-between"}>
                <Text style={fontStyles.titleLarge} >{phone}</Text>
                <Row alignItems={"center"} space={3}>
                    <TouchableOpacity
                        onPress={() => {
                            setIsEdit(true);
                            LayoutAnimation.easeInEaseOut();
                        }}
                        hitSlop={hitSlop}
                    >
                        <Icon name="edit-2" size={20} />
                    </TouchableOpacity>
                    <TouchableOpacity
                        onPress={() => {
                            onDelete();
                            LayoutAnimation.easeInEaseOut();
                        }}
                        hitSlop={hitSlop}
                    >
                        <Icon name="trash-2" size={20} />
                    </TouchableOpacity>
                </Row>
            </Row>
            :
            <Stack space={1}>
                <Input variant={'underlined'} placeholder={"Nhập số điện thoại "}
                    autoFocus
                    defaultValue={phone}
                    ref={inputRef}
                    returnKeyType="done"
                    keyboardType="phone-pad"
                    onBlur={onBlur}
                />
                <TextError message={errorPhone} />
            </Stack>
    )
}

const InputPhone = ({ phones, setPhones, hideAddPhone }) => {
    const inputRef = React.useRef<any>(null);
    const [errorPhone, setErrorPhone] = useState<string>('');
    const onBlur = (value) => {
        if (value.nativeEvent.text.trim().length === 0 && phones.length > 0) {
            hideAddPhone();
            return;
        }
        if (value.nativeEvent.text.trim().length === 0) {
            inputRef.current.focus();
            setErrorPhone("Vui lòng nhập số điện thoại")
            return;
        }

        if (phones.includes(value.nativeEvent.text)) {
            inputRef.current.focus();
            setErrorPhone("Số điện thoại đã tồn tại")
            return;
        }

        if (!validatePhoneNumber(value.nativeEvent.text)) {
            inputRef.current.focus();
            setErrorPhone("Số điện thoại không hợp lệ")
            return;
        }

        setPhones([...phones, value.nativeEvent.text])
        hideAddPhone();
    }
    return (
        <Stack space={1}>
            <Input variant={'underlined'}
                autoFocus
                placeholder="Nhập số điện thoại"
                // onChangeText={(value) => setPhone3(value)}
                keyboardType="phone-pad"
                returnKeyType="done"
                ref={inputRef}
                onBlur={onBlur}
            />
            <TextError message={errorPhone} />
        </Stack>
    )
}