import { fontStyles } from "app-assets";
import { ButtonBase, RadioSelect } from "app-component";
import { dataSortProductPos } from "core-assets";
import { ListProductProvider } from "core-modules";
import { observer } from "mobx-react";
import { Stack } from "native-base";
import * as React from 'react';
import { Text, TouchableOpacity, View } from "react-native";
import ReactNativeModal from "react-native-modal";
import Icon from "react-native-vector-icons/Ionicons";


interface IProps {
    provider: ListProductProvider;
}
export const SortProductInPos = React.forwardRef(({ provider }: IProps, ref) => {
    const [openType, setOpenType] = React.useState<boolean>(false);
    const [advanceSort, setAdvanceSort] = React.useState<any>({
        name: 'Hiện thị theo dạng thuộc tính',
        type: 1
    });

    const resetData = () => {
        if (provider.filter?.advanceSort) {
            setAdvanceSort(provider.filter?.advanceSort)
        }
    }

    const open = () => {
        setOpenType(true)
    }

    const close = () => {
        setOpenType(false)
        resetData()
    }

    React.useImperativeHandle(ref, () => ({
        close,
        open,
    }))

    const onSubmit = () => {
        provider.filter = {
            ...provider.filter,
            advanceSort: advanceSort,
            is_not_variant: advanceSort.type === 1 ? true : undefined,
            type: advanceSort.type === 1 ? undefined : "simple"
        }
        provider.refreshData();
        close();
    }

    return (
        <ReactNativeModal
            animationIn="slideInUp"
            animationOut="slideOutDown"
            style={{ padding: 0, margin: 0, justifyContent: 'flex-end', alignItems: 'flex-end' }}
            isVisible={openType}
            onBackdropPress={() => close()}
            onBackButtonPress={() => close()}>
            <View style={{ width: "100%", height: 330, backgroundColor: '#fff', borderTopRightRadius: 16, borderTopLeftRadius: 16 }}>
                <Stack p={3} flexDirection={'row'} alignItems="center" justifyContent={"space-between"}>
                    <View style={{ width: 25 }} />
                    <Text style={fontStyles.titleLarge}>Thiết lập hiển thị</Text>
                    <View style={{ width: 25 }} >
                        <TouchableOpacity onPress={() => close()}>
                            <Icon name="close" size={20} />
                        </TouchableOpacity>
                    </View>
                </Stack>
                <Stack p={3} space={3}>
                    <Text style={fontStyles.title}>Theo thứ tự:</Text>
                    <Stack space={2}>
                        {dataSortProductPos.map((item, index) =>
                            <RadioSelect
                                label={item.name}
                                isChecked={item.type === advanceSort.type}
                                onPress={() => { setAdvanceSort(item) }}
                                key={index} />
                        )}
                    </Stack>
                </Stack>
                <Stack position={"absolute"} bottom={0} left={0} right={0} p={3} paddingBottom={5} shadow={3} backgroundColor="#fff">
                    <ButtonBase
                        template="PRIMARY"
                        label="Xác nhận"
                        onPress={onSubmit}
                    />
                </Stack>
            </View>
        </ReactNativeModal >
    );
})

export const ModalSortProductInPos = observer(SortProductInPos);
