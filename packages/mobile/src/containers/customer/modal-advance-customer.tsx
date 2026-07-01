import { Colors, fontStyles } from "app-assets";
import { DV_WIDTH } from "app-common";
import { ButtonBase, ButtonOutline, DatePickerCustom, RadioSelect } from "app-component";
import { dataCustomersFilterList, dataDateRangeFilter, dataDateRangeFilterCallBack, ROLE, StatusFilterContact, TYPE_DATE } from "core-assets";
import { checkPermission } from "core-common";
import { AdvanceCustomersContext, AdvanceCustomersContextType } from "core-context";
import { observer } from "mobx-react";
import moment from "moment";
import { Stack } from "native-base";
import * as React from 'react';
import { LayoutAnimation, StyleSheet, Text, TouchableOpacity, View } from "react-native";
import ReactNativeModal from "react-native-modal";
const dataStatus = [
    { id: 5, title: 'Tất cả', },
    { id: 2, title: 'Bàn giao', },
    { id: 1, title: 'Chưa bàn giao', },
    { id: 3, title: 'Thu hồi', },
]
interface IProps {
}
export const AdvanceCustomer = React.forwardRef(({ }: IProps, ref) => {
    const { dateType, typeFilter, setHasAssigned, has_assigned, setDateType, setTypeFilter } = React.useContext(AdvanceCustomersContext) as AdvanceCustomersContextType;
    const [openType, setOpenType] = React.useState<boolean>(false);
    const [type, setType] = React.useState(StatusFilterContact.assign_date);
    const [fromDate, setFromDate] = React.useState<moment.Moment>(moment().startOf('month'));
    const [toDate, setToDate] = React.useState<moment.Moment>(moment().endOf('month'));
    const [dateTypeState, setDateTypeState] = React.useState<any>(TYPE_DATE.IN_MONTH);
    const [idStatus, setIdStatus] = React.useState<any>(5);

    const resetData = () => {
        setType(typeFilter)
        if (dateType !== dateTypeState) {
            setDateTypeState(dateType)
            if (dateType) {
                let dataTemp = dataDateRangeFilter.find(x => x.type === dateType);
                if (dataTemp) {
                    setFromDate(dataTemp.fromDate)
                    setToDate(dataTemp.toDate)
                }
            }
        }
        setIdStatus(has_assigned)
    }

    const open = () => {
        setOpenType(true)
    }

    const close = () => {
        resetData();
        setTimeout(() => {
            setOpenType(false)
        }, 300)
    }

    const onSubmit = () => {
        setDateType(dateTypeState);
        setTypeFilter(type)
        setOpenType(false)
        setHasAssigned(idStatus)
    }

    React.useEffect(() => {
        if (!fromDate || !toDate) return;
        if (type === 'callback') {
            let check = dataDateRangeFilterCallBack.find(x => x.fromDate.format('DD/MM/YYYY') === fromDate.format('DD/MM/YYYY')
                && x.toDate.format('DD/MM/YYYY') === toDate.format('DD/MM/YYYY'))
            if (check) {
                setDateTypeState(check.type)
            } else {
                setDateTypeState(undefined)
            }
        } else {
            let check = dataDateRangeFilter.find(x => x.fromDate.format('DD/MM/YYYY') === fromDate.format('DD/MM/YYYY')
                && x.toDate.format('DD/MM/YYYY') === toDate.format('DD/MM/YYYY'))
            if (check) {
                setDateTypeState(check.type)
            } else {
                setDateTypeState(undefined)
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
            coverScreen={false}
            useNativeDriver
            onBackdropPress={() => close()}
            onBackButtonPress={() => close()}>
            {openType &&
                <View style={{ width: "90%", backgroundColor: '#fff', borderRadius: 4 }}>
                    <Stack p={3}>
                        <Text style={fontStyles.titleLarge}>Thiết lập hiển thị</Text>
                    </Stack>
                    {(checkPermission(ROLE.ROLE_TYPE_ADMIN) || checkPermission(ROLE.ROLE_TYPE_OWS_SALE_MANAGER)) &&
                        <Stack paddingX={3} paddingY={1} space={2}>
                            <Text style={fontStyles.title}>Trạng thái bàn giao:</Text>
                            {dataStatus.map((item, index) =>
                                <Stack key={index}>
                                    <RadioSelect
                                        onPress={() => {
                                            LayoutAnimation.easeInEaseOut();
                                            setIdStatus(Number(item.id))
                                            if (item.id == 2) {
                                                setType(StatusFilterContact.created_at)
                                            }
                                        }}
                                        label={item.title}
                                        isChecked={idStatus === item.id}
                                    />
                                </Stack>
                            )}
                        </Stack>
                    }
                    <Stack paddingX={3} paddingY={1} space={2}>
                        <Text style={fontStyles.title}>Hiển thị:</Text>
                        {dataCustomersFilterList.map((item, index) =>
                            <Stack key={index}>
                                <RadioSelect
                                    onPress={() => {
                                        LayoutAnimation.easeInEaseOut();
                                        setType(item.type)
                                    }}
                                    disabled={idStatus === 2 && item.type === StatusFilterContact.assign_date}
                                    label={item.name}
                                    isChecked={type === item.type}
                                />
                            </Stack>
                        )}
                    </Stack>
                    <Stack p={3}>
                        <Text style={fontStyles.title}>Thời gian:</Text>
                        {dateTypeState !== 'all' &&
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
                            {type === 'callback' ?
                                dataDateRangeFilterCallBack.map((item, index) =>
                                    <TouchableOpacity key={index} style={dateTypeState === item.type ? styles.btnActiveTime : styles.btnTime}
                                        onPress={() => {
                                            LayoutAnimation.easeInEaseOut();
                                            setFromDate(item.fromDate)
                                            setToDate(item.toDate)
                                            setDateTypeState(item.type)

                                        }}
                                    >
                                        <Text style={dateTypeState === item.type ? fontStyles.primary : fontStyles.txtNormal}>{item.name}</Text>
                                    </TouchableOpacity>
                                )
                                :
                                dataDateRangeFilter.map((item, index) =>
                                    <TouchableOpacity key={index} style={dateTypeState === item.type ? styles.btnActiveTime : styles.btnTime}
                                        onPress={() => {
                                            LayoutAnimation.easeInEaseOut();
                                            setFromDate(item.fromDate)
                                            setToDate(item.toDate)
                                            setDateTypeState(item.type)

                                        }}
                                    >
                                        <Text style={dateTypeState === item.type ? fontStyles.primary : fontStyles.txtNormal}>{item.name}</Text>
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
            }
        </ReactNativeModal >
    );
})

export const ModalAdvanceCustomer = observer(AdvanceCustomer);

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