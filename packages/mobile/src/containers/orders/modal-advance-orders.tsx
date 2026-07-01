import { Colors, fontStyles } from "app-assets";
import { DV_WIDTH } from "app-common";
import { ButtonBase, ButtonOutline, DatePickerCustom } from "app-component";
import { dataDateRangeFilter, dataDateRangeFilterCallBack, TYPE_DATE } from "core-assets";
import { ListOrdersAllProvider } from "core-modules";
import { observer } from "mobx-react";
import moment from "moment";
import { Stack } from "native-base";
import * as React from 'react';
import { LayoutAnimation, StyleSheet, Text, TouchableOpacity, View } from "react-native";
import ReactNativeModal from "react-native-modal";

interface IProps {
    provider: ListOrdersAllProvider;
}
export const AdvanceOrders = React.forwardRef(({ provider }: IProps, ref) => {
    const [openType, setOpenType] = React.useState<boolean>(false);
    const [fromDate, setFromDate] = React.useState<moment.Moment>(moment().startOf('month'));
    const [toDate, setToDate] = React.useState<moment.Moment>(moment().endOf('month'));
    const [dateType, setDateType] = React.useState<any>(TYPE_DATE.IN_MONTH);

    const resetData = () => {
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
        resetData();
        setOpenType(false)
    }

    const onSubmit = () => {
        provider.filter = {
            ...provider.filter,
            start_date: fromDate?.format('DD-MM-YYYY'),
            end_date: toDate?.format('DD-MM-YYYY'),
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

        provider.refreshData();
        setOpenType(false)
    }

    React.useEffect(() => {
        if (!fromDate || !toDate) return;
        let check = dataDateRangeFilter.find(x => x.fromDate.format('DD/MM/YYYY') === fromDate.format('DD/MM/YYYY')
            && x.toDate.format('DD/MM/YYYY') === toDate.format('DD/MM/YYYY'))
        if (check) {
            setDateType(check.type)
        } else {
            setDateType(undefined)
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
                        {dataDateRangeFilter.map((item, index) =>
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
                        label="Hủy bỏ" template="RED" onPress={close} style={{ width: (DV_WIDTH * 0.9 - 24 - 12) / 2 }} />
                    <ButtonBase
                        label="Áp dụng" template="PRIMARY" onPress={onSubmit} style={{ width: (DV_WIDTH * 0.9 - 24 - 12) / 2 }} />
                </Stack>
            </View>
        </ReactNativeModal >
    );
})

export const ModalAdvanceOrders = observer(AdvanceOrders);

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