import { fontStyles } from "app-assets";
import { ShowError } from "app-common";
import { IconBase } from "app-component";
import { ColorsBase } from "core-assets";
import { ValidateEmail, validatePhoneNumber } from "core-common";
import { ContactModel } from "core-model";
import { observer } from "mobx-react";
import { Input, Row } from "native-base";
import * as React from 'react';
import { LayoutAnimation, Text, TouchableOpacity } from "react-native";

interface IProps {
    item: string;
    onUpdate: () => void;
    detail: ContactModel;
    index: number;
    type: "phone" | "email";
}
export const ItemPhoneEmailEdit = observer(({ type, item, onUpdate, detail, index }: IProps) => {
    const [isEdit, setIsEdit] = React.useState(false);
    const [value, setValue] = React.useState(item);

    React.useEffect(() => {
        if (isEdit) {
            setValue(item)
        }
    }, [item])

    const onSubmitEditing = (e) => {
        if (type === "phone" && !validatePhoneNumber(e.nativeEvent.text)) {
            ShowError("Số điện thoại không hợp lệ")
            return;
        }
        if (type === "email" && !ValidateEmail(e.nativeEvent.text)) {
            ShowError("Email không hợp lệ")
            return;
        }
        if (type === "phone")
            detail.email_list[index] = value
        if (type === "email")
            detail.phone_list[index] = value
        setIsEdit(!isEdit)
        onUpdate()
        LayoutAnimation.easeInEaseOut();
    }

    return (
        <Row space={2} alignItems={"center"}>
            <IconBase name='mobile-outline' size={16} />
            {isEdit ?
                <Input variant={"underlined"} width={200}
                    value={value}
                    onChangeText={(text) => { setValue(text) }}
                    autoFocus
                    keyboardType={type === "phone" ? "phone-pad" : "email-address"}
                    returnKeyType="done"
                    returnKeyLabel="Xong"
                    onSubmitEditing={onSubmitEditing}
                />
                :
                <Text style={fontStyles.txtNormal}>{item}</Text>
            }

            <TouchableOpacity
                onPress={() => {
                    setValue(item)
                    setIsEdit(!isEdit)
                    LayoutAnimation.easeInEaseOut();
                }}
            >
                {isEdit ?
                    <IconBase name='close-outline' size={16} color={ColorsBase.blue[400]} />
                    :
                    <IconBase name='edit-outline' size={16} color={ColorsBase.blue[400]} />
                }
            </TouchableOpacity>
        </Row>
    );
})