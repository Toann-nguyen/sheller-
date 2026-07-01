import { Colors } from 'app-assets';
import { Stack } from 'native-base';
import React, { useEffect, useImperativeHandle, useState } from 'react';
import { Dimensions, Text, TouchableOpacity } from "react-native";
import ReactNativeModal from "react-native-modal";
import { Picker } from 'react-native-wheel-pick';

const { width, height } = Dimensions.get('window');
interface IProps {
    data: any;
    value?: string;
    onSelect: (value) => void;
}
export const PickerItem = ({ data, value, onSelect }: IProps, ref) => {
    const [valueType, setValueType] = useState<string>()
    const [valueTemp, setValueTemp] = useState<string>()
    const [isOpen, setOpen] = useState<boolean>(false)

    useEffect(() => {
        if (value)
            setValueType(value)
    }, [value])

    const open = () => {
        setOpen(true)
    }
    useImperativeHandle(ref, () => ({
        open
    }))

    const onChange = (value) => {
        setValueTemp(value)
    }
    const onSubmit = () => {
        let item = data.find(x => x.label === valueTemp)
        onSelect(item.type)
        setOpen(false)
    }
    const onCancel = () => {
        setOpen(false)
    }

    return <ReactNativeModal isVisible={isOpen}
        animationIn="fadeIn"
        animationOut="fadeOut"
        onBackdropPress={() => setOpen(false)}
        onBackButtonPress={() => setOpen(false)}
        style={{ flex: 1, width: "100%", height: '100%', padding: 0, margin: 0, justifyContent: 'flex-end' }}>
        <Stack flexDirection={"row"} backgroundColor="white" p={3} justifyContent="space-between" alignItems={"center"}>
            <TouchableOpacity onPress={onCancel}>
                <Text style={{ color: Colors.semantic[1], fontWeight: '500' }}>Hủy</Text>
            </TouchableOpacity>
            <TouchableOpacity onPress={onSubmit}>
                <Text style={{ color: Colors.primary[1], fontWeight: '500' }}>Xác nhận</Text>
            </TouchableOpacity>
        </Stack>
        <Picker
            style={{ backgroundColor: 'white', height: 215 }}
            selectedValue={data.find(x => String(x.type) === valueType)?.label}
            pickerData={data.map(x => x.label)}
            onValueChange={value => { onChange(value) }}
        />
    </ReactNativeModal>
}

export const PickerCustom = React.forwardRef(PickerItem);