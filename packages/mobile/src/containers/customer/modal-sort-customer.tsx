import { fontStyles } from "app-assets";
import { ButtonBase, RadioSelect } from "app-component";
import { dataSortType } from "core-assets";
import { ListCustomerProvider } from "core-modules";
import { observer } from "mobx-react";
import { Stack } from "native-base";
import * as React from 'react';
import { Text, View } from "react-native";
import ReactNativeModal from "react-native-modal";

interface IProps {
    provider: ListCustomerProvider;
}
export const SortCustomers = React.forwardRef(({ provider }: IProps, ref) => {
    const [openType, setOpenType] = React.useState<boolean>(false);
    const [sortType, setSortType] = React.useState<any>("-");
    const refresh = () => {
        let sortStr = provider.filter.sort.substring(0, 1);
        setSortType(sortStr)
    }

    const open = () => {
        setOpenType(true)
        refresh();
    }

    const close = () => {
        setOpenType(false)
    }

    React.useImperativeHandle(ref, () => ({
        close,
        open,
    }))

    const onSubmit = () => {
        provider.filter.sort = sortType + provider.filter.date_filter_type;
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
            <View style={{ width: "100%", height: 200, backgroundColor: '#fff', borderTopRightRadius: 16, borderTopLeftRadius: 16 }}>
                <Stack p={3} space={3}>
                    <Text style={fontStyles.title}>Theo thứ tự:</Text>
                    <Stack space={2}>
                        {dataSortType.map((item, index) =>
                            <RadioSelect
                                label={item.name}
                                isChecked={item.type === sortType}
                                onPress={() => { setSortType(item.type) }}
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

export const ModalSortCustomers = observer(SortCustomers);
