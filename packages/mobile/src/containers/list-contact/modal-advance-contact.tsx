import { Colors, fontStyles } from "app-assets";
import { DV_WIDTH } from "app-common";
import { ButtonBase, ButtonOutline, DatePickerCustom, RadioSelect } from "app-component";
import { dataContactFilterList, dataDateRangeFilter, dataDateRangeFilterCallBack, StatusFilterContact, StatusSortContact, TYPE_DATE } from "core-assets";
import { ListContactProvider } from "core-modules";
import { observer } from "mobx-react";
import moment from "moment";
import { Stack } from "native-base";
import * as React from 'react';
import { LayoutAnimation, StyleSheet, Text, TouchableOpacity, View } from "react-native";
import ReactNativeModal from "react-native-modal";
interface IProps {
    provider: ListContactProvider;
}
export const AdvanceContact = React.forwardRef(({ provider }: IProps, ref) => {
    const [openType, setOpenType] = React.useState<boolean>(false);
    const [typeFilter, setTypeFilter] = React.useState(StatusFilterContact.assign_date);
    const [fromDate, setFromDate] = React.useState<moment.Moment>(moment().startOf('month'));
    const [toDate, setToDate] = React.useState<moment.Moment>(moment().endOf('month'));
    const [dateType, setDateType] = React.useState<any>(TYPE_DATE.IN_MONTH);

    const resetData = () => {
        if (provider.filter?.callback) {
            setTypeFilter(StatusFilterContact.callback_at)
        } else
            setTypeFilter(provider.filter.date_filter_type)

        if (provider.filter?.start_date)
            setFromDate(moment(provider.filter.start_date, 'DD-MM-YYYY'))
        if (provider.filter?.end_date)
            setToDate(moment(provider.filter.end_date, 'DD-MM-YYYY'))
        if (!dateType && provider.filter.title_date_filter) {
            let dataTemp;
            if (provider.filter?.callback) {
                dataTemp = dataDateRangeFilterCallBack.find(x => x.type === provider.filter.title_date_filter);
            } else {
                dataTemp = dataDateRangeFilter.find(x => x.type === provider.filter.title_date_filter);
            }
            if (dataTemp) {
                setFromDate(dataTemp.fromDate)
                setToDate(dataTemp.toDate)
            }
        }
        setDateType(provider.filter.title_date_filter)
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

    const onSubmit = () => {
        if (typeFilter !== StatusFilterContact.callback_at) {
            provider.filter!.callback = undefined;
            provider.filter = {
                ...provider.filter,
                [typeFilter]: `${fromDate?.format('DD-MM-YYYY')},${toDate?.format('DD-MM-YYYY')}`,
                sort: provider.filter.sortType + typeFilter,
                start_date: fromDate?.format('YYYY-MM-DD'),
                end_date: toDate?.format('YYYY-MM-DD'),
                date_filter_type: typeFilter,
            }
        }
        if (typeFilter === StatusFilterContact.callback_at) {
            provider.filter = {
                ...provider.filter,
                date_filter_type: undefined,
                callback_at: `${fromDate?.format('DD-MM-YYYY')},${toDate?.format('DD-MM-YYYY')}`,
                callback: true,
            }
        }

        provider.filter = {
            ...provider.filter,
            title_date_filter: dateType
        }
        if (dateType === 'all') {
            provider.filter = {
                ...provider.filter,
                start_date: undefined,
                end_date: undefined,
                title_date_filter: dateType
            }
        }

        if (provider?.filter?.callback) {
            provider.filter = {
                ...provider.filter,
                sort: provider.filter.sortType + StatusSortContact.created_at,
                advanceSort: {
                    type: StatusSortContact.created_at,
                    name: 'Ngày sản suất'
                }
            }
        }
        if (provider?.filter?.date_filter_type === StatusFilterContact.created_at) {
            provider.filter = {
                ...provider.filter,
                sort: provider.filter.sortType + StatusSortContact.created_at,
                advanceSort: {
                    type: StatusSortContact.created_at,
                    name: 'Ngày sản suất'
                }
            }
        }
        if (provider?.filter?.date_filter_type === StatusFilterContact.imported_at) {
            provider.filter = {
                ...provider.filter,
                sort: provider.filter.sortType + StatusSortContact.imported_at,
                advanceSort: {
                    type: StatusSortContact.created_at,
                    name: 'Ngày sản suất'
                }
            }
        }
        if (provider?.filter?.date_filter_type === StatusFilterContact.assign_date) {
            provider.filter = {
                ...provider.filter,
                sort: provider.filter.sortType + StatusSortContact.created_at,
                advanceSort: {
                    type: StatusSortContact.created_at,
                    name: 'Ngày sản suất'
                }
            }
        }
        if (provider?.filter?.date_filter_type === StatusFilterContact.level_transition_date) {
            provider.filter = {
                ...provider.filter,
                sort: provider.filter.sortType + StatusSortContact.level_transition_date,
                advanceSort: {
                    type: StatusSortContact.created_at,
                    name: 'Ngày sản suất'
                }
            }
        }

        provider.refreshData();
        setOpenType(false)
    }

    React.useEffect(() => {
        if (!fromDate || !toDate) return;
        if (typeFilter === StatusFilterContact.callback_at) {
            let check = dataDateRangeFilterCallBack.find(x => x.fromDate.format('DD/MM/YYYY') === fromDate.format('DD/MM/YYYY')
                && x.toDate.format('DD/MM/YYYY') === toDate.format('DD/MM/YYYY'))
            if (check) {
                setDateType(check.type)
            } else {
                setDateType(undefined)
            }
        } else {
            let check = dataDateRangeFilter.find(x => x.fromDate.format('DD/MM/YYYY') === fromDate.format('DD/MM/YYYY')
                && x.toDate.format('DD/MM/YYYY') === toDate.format('DD/MM/YYYY'))
            if (check) {
                setDateType(check.type)
            } else {
                setDateType(undefined)
            }
        }
    }, [fromDate, toDate])

    React.useImperativeHandle(ref, () => ({
        close,
        open,
    }))

    return (
        <ReactNativeModal
            animationIn="slideInUp"
            animationOut="slideOutDown"
            style={{ padding: 0, margin: 0, justifyContent: 'center', alignItems: 'center' }}
            isVisible={openType}
            onBackdropPress={() => close()}
            onBackButtonPress={() => close()}>
            <View style={{ width: "90%", backgroundColor: '#fff', borderRadius: 4 }}>
                <Stack p={3}>
                    <Text style={fontStyles.titleLarge}>Thiết lập hiển thị</Text>
                </Stack>
                <Stack paddingX={3} paddingY={1} space={2}>
                    {dataContactFilterList.map((item, index) =>
                        <RadioSelect
                            key={index}
                            onPress={() => {
                                LayoutAnimation.easeInEaseOut();
                                setTypeFilter(item.type)
                            }}
                            label={item.name}
                            isChecked={typeFilter === item.type}
                        />
                    )}
                </Stack>
                <Stack p={3}>
                    <Text style={fontStyles.title}>Thời gian</Text>
                    {dateType !== 'all' &&
                        <Stack flexDirection={"row"} alignItems="center" marginTop={2}>
                            <DatePickerCustom
                                date={fromDate}
                                onChangeDate={(date) => { setFromDate(date) }}
                                format="DD/MM/YYYY"
                                style={styles.selectDate}
                                maximumDate={new Date(toDate.valueOf())}
                            />
                            <View style={{ width: 12 }} />
                            <DatePickerCustom
                                date={toDate}
                                onChangeDate={(date) => { setToDate(date) }}
                                format="DD/MM/YYYY"
                                style={styles.selectDate}
                                minimumDate={new Date(fromDate.valueOf())}
                            />
                        </Stack>
                    }
                    <Stack flexDirection={"row"} flexWrap="wrap" marginX={-3}>
                        {typeFilter === StatusFilterContact.callback_at ?
                            dataDateRangeFilterCallBack.map((item, index) =>
                                <TouchableOpacity key={index} style={dateType === item.type ? styles.btnActiveTime : styles.btnTime}
                                    onPress={() => {
                                        LayoutAnimation.easeInEaseOut();
                                        setFromDate(item.fromDate)
                                        setToDate(item.toDate)
                                        setDateType(item.type)

                                    }}
                                >
                                    <Text style={dateType === item.type ? fontStyles.primary : fontStyles.txtNormal}>{item.name}</Text>
                                </TouchableOpacity>
                            )
                            :
                            dataDateRangeFilter.map((item, index) =>
                                <TouchableOpacity key={index} style={dateType === item.type ? styles.btnActiveTime : styles.btnTime}
                                    onPress={() => {
                                        LayoutAnimation.easeInEaseOut();
                                        setFromDate(item.fromDate)
                                        setToDate(item.toDate)
                                        setDateType(item.type)

                                    }}
                                >
                                    <Text style={dateType === item.type ? fontStyles.primary : fontStyles.txtNormal}>{item.name}</Text>
                                </TouchableOpacity>
                            )
                        }
                    </Stack>
                </Stack>
                <Stack flexDirection={"row"} alignItems="center" borderBottomLeftRadius={4} borderBottomRightRadius={4} justifyContent={"space-between"} shadow={4} p={3} backgroundColor="#fff">
                    <ButtonOutline
                        label="Hủy bỏ" template="RED"
                        onPress={close}
                        style={{ width: (DV_WIDTH * 0.9 - 24 - 12) / 2 }} />
                    <ButtonBase
                        label="Áp dụng" template="PRIMARY"
                        onPress={onSubmit}
                        style={{ width: (DV_WIDTH * 0.9 - 24 - 12) / 2 }} />
                </Stack>
            </View>
        </ReactNativeModal >
    );
})

export const ModalAdvanceContact = observer(AdvanceContact);

const styles = StyleSheet.create({
    container: {
        height: '100%',
        width: '100%',
        padding: 0,
        flex: 1,
        backgroundColor: '#fff',
    },
    selectDate: {
        height: 36,
        width: (DV_WIDTH * 0.9 - 24 - 12) / 2,
        borderRadius: 4,
        justifyContent: 'center',
        alignItems: 'center',
    },
    btnTime: {
        height: 36,
        width: (DV_WIDTH * 0.9 - 36) / 2,
        borderRadius: 4,
        justifyContent: 'center',
        alignItems: 'center',
        backgroundColor: Colors.background2[2],
        marginLeft: 12,
        marginTop: 12,
    },
    btnActiveTime: {
        height: 36,
        width: (DV_WIDTH * 0.9 - 36) / 2,
        borderRadius: 4,
        justifyContent: 'center',
        alignItems: 'center',
        borderColor: Colors.primary[1],
        borderWidth: 1,
        marginTop: 12,
        marginLeft: 12
    },

})