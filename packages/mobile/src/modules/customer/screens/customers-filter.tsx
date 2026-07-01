import { Colors, Fonts, fontStyles } from 'app-assets';
import { DV_WIDTH, getStatusBarHeight } from 'app-common';
import { DatePickerCustom, IconBase } from 'app-component';
import { dataDateRangeFilterCallBack, hitSlop, TYPE_DATE } from "core-assets";
import { ListCustomerProvider } from 'core-modules';
import { cacheService } from "core-service";
import { observer } from 'mobx-react';
import moment from 'moment';
import { Row, Stack } from 'native-base';
import React, { useEffect } from 'react';
import { LayoutAnimation, ScrollView, StyleSheet, Text, TouchableOpacity, View } from 'react-native';
import Icon from 'react-native-vector-icons/Ionicons';

interface IProps {
    navigation: any;
    route: any
}
export const CustomersFilterScreen = observer(({ navigation, route }: IProps) => {
    const provider: ListCustomerProvider = route.params?.provider;
    const [statusLevel, setStatusLevel] = React.useState<'short' | 'full'>('short');
    const [fromDate, setFromDate] = React.useState<moment.Moment>(moment().startOf('month'));
    const [toDate, setToDate] = React.useState<moment.Moment>(moment().endOf('month'));
    const [dateTypeState, setDateTypeState] = React.useState<any>(TYPE_DATE.ALL);
    const [dataUsers, setDataUsers] = React.useState<any[]>([]);


    useEffect(() => {
        if (provider.filter?.employee_ids) {
            setDataUsers(provider.filter.employee_ids.split(","))
        }
        if (provider.filter?.appointment_start_time) {
            let temp = dataDateRangeFilterCallBack.find(x => x.fromDate.format("YYYY-MM-DD") === provider.filter?.appointment_start_time &&
                x.toDate.format("YYYY-MM-DD") === provider.filter?.appointment_end_time
            )
            if (temp) {
                setDateTypeState(temp.type)
                setFromDate(temp.fromDate)
                setToDate(temp.toDate)
            } else {
                setFromDate(provider.filter?.appointment_start_time)
                setToDate(provider.filter?.appointment_end_time)
            }
        }
    }, [provider])

    const onApply = () => {
        let filterModel: any = provider.filter;
        if (dateTypeState === TYPE_DATE.ALL) {
            filterModel = {
                ...filterModel,
                appointment_start_time: undefined,
                appointment_end_time: undefined,
            }
        } else {
            filterModel = {
                ...filterModel,
                appointment_start_time: fromDate.format('YYYY-MM-DD'),
                appointment_end_time: toDate.format('YYYY-MM-DD'),
                appointment_time: 4,
            }
        }
        if (dataUsers.length > 0) {
            filterModel.employee_ids = dataUsers.join(",");
        } else {
            filterModel.employee_ids = undefined;
        }
        provider.filter = filterModel;
        provider.refreshData();
        navigation.goBack()
    }

    const onReset = () => {
        provider.setFilter({
            appointment_start_time: undefined,
            appointment_end_time: undefined,
            employee_ids: undefined,
            ...provider.filter,
        })
        provider.refreshData();
        navigation.goBack()
    }

    const onNextStatus = () => {
        LayoutAnimation.easeInEaseOut();
        if (statusLevel === 'short') {
            setStatusLevel('full')
        } else
            setStatusLevel('short')
    }

    const onSelectUser = (item) => {
        if (dataUsers.find(x => x === String(item.id)))
            setDataUsers(dataUsers.filter(x => x !== String(item.id)))

        else {
            setDataUsers([...dataUsers, String(item.id)])
        }
    }

    return (
        <View style={styles.container}>
            <View style={styles.viewHeader}>
                <TouchableOpacity style={{ width: 40 }} hitSlop={hitSlop} onPress={() => navigation.goBack()}>
                    <Icon name='close' size={24} />
                </TouchableOpacity>
                <Text style={fontStyles.titleLarge}>Bộ lọc</Text>
                <View style={{ width: 40 }} />
            </View>
            <ScrollView showsVerticalScrollIndicator={false} contentContainerStyle={{ paddingBottom: 100 }}>
                <Stack p={3}>
                    <Text style={fontStyles.title}>Thời gian hẹn cuối</Text>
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
                        {dataDateRangeFilterCallBack.map((item, index) =>
                            <TouchableOpacity key={index}
                                style={dateTypeState === item.type ? styles.btnActiveTime : styles.btnTime}
                                onPress={() => {
                                    LayoutAnimation.easeInEaseOut();
                                    setFromDate(item.fromDate)
                                    setToDate(item.toDate)
                                    setDateTypeState(item.type)
                                }}
                            >
                                <Text style={dateTypeState === item.type ? fontStyles.primary : fontStyles.txtNormal}>{item.name}</Text>
                            </TouchableOpacity>
                        )}
                    </Stack>
                </Stack>
                <Stack px={2} space={2} mt={4}>
                    <Row justifyContent={"space-between"} alignItems="center">
                        <Text style={fontStyles.titleLarge}>Nhân viên</Text>
                        <TouchableOpacity onPress={onNextStatus}>
                            {statusLevel === "short" &&
                                <IconBase name={"detail-1"} size={24} color={Colors.primary[1]} />
                            }
                            {statusLevel === "full" &&
                                <IconBase name={"detail-2"} size={24} color={Colors.primary[1]} />
                            }

                        </TouchableOpacity>
                    </Row>
                    <Stack flexWrap={"wrap"} flexDirection="row">
                        {cacheService.users.map((item, index) =>
                            <TouchableOpacity key={index} onPress={() => onSelectUser(item)} >
                                <Stack mr={2} borderRadius={4} mb={2} py={1} px={2} borderWidth={1} borderColor={dataUsers.includes(String(item.id)) ? Colors.primary[1] : Colors.neutral[3]}>
                                    <Text style={[fontStyles.sub, { color: dataUsers.includes(String(item.id)) ? Colors.primary[1] : Colors.neutral[1] }]}>{statusLevel === "full" ? item.fullname : item.username}</Text>
                                </Stack>
                            </TouchableOpacity>
                        )}
                    </Stack>
                </Stack>
            </ScrollView>
            <Stack position={"absolute"} backgroundColor="#fff" shadow={3} flexDirection="row" justifyContent={"space-between"} justifyItems={"center"} left={0} right={0} bottom={0} p={3} paddingBottom={5}>
                <TouchableOpacity style={styles.btnReset} onPress={onReset}>
                    <Text style={fontStyles.titlePrimary}>Thiết lập lại</Text>
                </TouchableOpacity>
                <TouchableOpacity style={styles.btnApply} onPress={onApply}>
                    <Text style={fontStyles.txtWhite}>Áp dụng</Text>
                </TouchableOpacity>
            </Stack>
        </View>
    );
})



const styles = StyleSheet.create({
    container: {
        height: '100%',
        width: '100%',
        padding: 0,
        flex: 1,
        backgroundColor: '#fff',
        paddingTop: getStatusBarHeight(),
    },
    viewHeader: {
        paddingHorizontal: 12,
        flexDirection: 'row',
        alignItems: 'center',
        justifyContent: 'space-between',
        height: 40,
    },
    viewContent: {
        padding: 12,
        flex: 1,
    },
    viewDate: {
        flexDirection: 'row',
        alignItems: 'center',
        marginTop: 16,
    },
    btnDate: {
        borderWidth: 1,
        borderRadius: 16,
        paddingHorizontal: 8,
        paddingVertical: 4,
        marginRight: 16,
    },
    btnStatus: {
        borderWidth: 1,
        borderRadius: 4,
        paddingHorizontal: 8,
        paddingVertical: 4,
        marginRight: 8,
        marginBottom: 8,
        borderColor: Colors.neutral[3]
    },
    btnSelect: {
        backgroundColor: Colors.primary[2],
        borderRadius: 4,
        paddingHorizontal: 8,
        paddingVertical: 4,
        marginRight: 8,
        marginBottom: 8,
        borderWidth: 1,
        borderColor: Colors.primary[1]
    },
    txtSelect: {
        fontSize: 12,
        color: Colors.primary[1],
        fontFamily: Fonts.family.SFProDisplay,
    },
    viewSelectTime: {
        alignItems: 'center',
        flexDirection: 'row',
        justifyContent: 'space-between',
        marginTop: 16,
        marginBottom: 32,
    },
    txtStatus: {
        fontSize: 12,
        fontFamily: Fonts.family.SFProDisplay,
        color: Colors.neutral[2]
    },
    footer: {
        width: '100%',
        position: 'absolute',
        bottom: 16,
        height: 40,
        flexDirection: 'row',
        alignItems: 'center', justifyContent: 'flex-end'
    },
    btnReset: {
        borderWidth: 1,
        borderColor: Colors.primary[1],
        borderRadius: 4,
        paddingHorizontal: 8,
        paddingVertical: 4,
        width: '35%',
        height: 48,
        alignItems: 'center',
        justifyContent: 'center'
    },
    btnApply: {
        alignItems: 'center',
        justifyContent: 'center',
        width: '60%',
        height: 48,
        marginLeft: 8,
        borderRadius: 4,
        paddingHorizontal: 8,
        paddingVertical: 4,
        backgroundColor: Colors.primary[1],
    },
    btnTime: {
        height: 36,
        width: (DV_WIDTH - 36) / 2,
        borderRadius: 4,
        justifyContent: 'center',
        alignItems: 'center',
        backgroundColor: Colors.background2[2],
        marginLeft: 12,
        marginTop: 12,
    },
    btnActiveTime: {
        height: 36,
        width: (DV_WIDTH - 36) / 2,
        borderRadius: 4,
        justifyContent: 'center',
        alignItems: 'center',
        borderColor: Colors.primary[1],
        borderWidth: 1,
        marginTop: 12,
        marginLeft: 12
    },
    selectDate: {
        height: 36,
        width: (DV_WIDTH - 36) / 2,
        borderRadius: 4,
        justifyContent: 'center',
        alignItems: 'center',
    },
})