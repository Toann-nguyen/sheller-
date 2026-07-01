import { fontStyles } from "app-assets";
import { ButtonBase, RadioSelect } from "app-component";
import { dataAdvanceSortAssign, dataAdvanceSortCallBack, dataAdvanceSortCreate, dataAdvanceSortImported, dataSortType, StatusFilterContact } from "core-assets";
import { ListContactProvider } from "core-modules";
import { observer } from "mobx-react";
import { Stack } from "native-base";
import * as React from 'react';
import { Text, TouchableOpacity, View } from "react-native";
import ReactNativeModal from "react-native-modal";
import Icon from "react-native-vector-icons/Ionicons";

interface IProps {
    provider: ListContactProvider;
}
export const SortContact = React.forwardRef(({ provider }: IProps, ref) => {
    const [openType, setOpenType] = React.useState<boolean>(false);
    const [sortType, setSortType] = React.useState<any>("-");
    const [advanceSort, setAdvanceSort] = React.useState<any>({
        name: 'Ngày sản suất',
        type: 'created_at'
    });

    const resetData = () => {
        if (provider.filter?.sortType) {
            setSortType(provider.filter?.sortType)
        }
        if (provider.filter?.advanceSort) {
            setAdvanceSort(provider.filter?.advanceSort)
        }
    }

    const open = () => {
        setOpenType(true)
    }

    const close = () => {
        setOpenType(false)
        setTimeout(() => {
            resetData();
        }, 500)
    }

    React.useImperativeHandle(ref, () => ({
        close,
        open,
    }))

    const onSubmit = () => {
        provider.filter = {
            ...provider.filter,
            sortType: sortType,
            advanceSort: advanceSort,
            sort: sortType + advanceSort.type,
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
                    <Text style={fontStyles.titleLarge}>Thiết lập sắp xếp</Text>
                    <View style={{ width: 25 }} >
                        <TouchableOpacity onPress={() => close()}>
                            <Icon name="close" size={20} />
                        </TouchableOpacity>
                    </View>
                </Stack>

                <Stack paddingX={3} space={2}>
                    <Text style={fontStyles.title}>Hiển thị sắp xếp theo:</Text>
                    {provider?.filter?.date_filter_type === StatusFilterContact.created_at &&
                        <>
                            {dataAdvanceSortCreate.map((item, index) =>
                                <RadioSelect label={item.name} isChecked={advanceSort.type === item.type}
                                    onPress={() => { setAdvanceSort(item) }}
                                    key={index}
                                />
                            )}
                        </>
                    }
                    {provider?.filter?.callback &&
                        <>
                            {dataAdvanceSortCallBack.map((item, index) =>
                                <RadioSelect label={item.name} isChecked={advanceSort.type === item.type}
                                    onPress={() => { setAdvanceSort(item) }}
                                    key={index}
                                />
                            )}
                        </>
                    }

                    {provider?.filter?.date_filter_type === StatusFilterContact.assign_date &&
                        <>
                            {dataAdvanceSortAssign.map((item, index) =>
                                <RadioSelect label={item.name} isChecked={advanceSort.type === item.type}
                                    onPress={() => { setAdvanceSort(item) }}
                                    key={index}
                                />
                            )}
                        </>
                    }

                    {(provider?.filter?.date_filter_type === StatusFilterContact.imported_at || provider?.filter?.date_filter_type === StatusFilterContact.level_transition_date) &&
                        <>
                            {dataAdvanceSortImported.map((item, index) =>
                                <RadioSelect label={item.name} isChecked={advanceSort.type === item.type}
                                    onPress={() => { setAdvanceSort(item) }}
                                    key={index}
                                />
                            )}
                        </>
                    }

                </Stack>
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

export const ModalSortContact = observer(SortContact);
