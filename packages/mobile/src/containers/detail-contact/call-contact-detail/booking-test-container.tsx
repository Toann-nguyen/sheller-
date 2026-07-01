import { Colors } from "app-assets";
import { Hr } from "app-component";
import { useStores } from "app-store";
import { ContactModel } from "core-model";
import { ContactAPI } from "core-server";
import { observer } from 'mobx-react';
import moment from "moment";
import { Stack, TextArea, Toast } from "native-base";
import * as React from 'react';
import { StyleSheet, Text, TouchableOpacity, View } from "react-native";
import { Calendar } from 'react-native-calendars';
interface IProps {
    detail?: ContactModel
}
export const BookingTestContainer = observer(({ detail }: IProps) => {
    const [data, setData] = React.useState<any>([])
    const [dataWithDay, setDataWithDay] = React.useState<any>();
    const [isNewBooking, setNewBooking] = React.useState<boolean>(false)
    const [dataSelect, setDataSelect] = React.useState<any[]>([]);
    const [notes, setNotes] = React.useState<any>([]);
    const [activeDate, setActiveDate] = React.useState<moment.Moment>(moment());
    const [activeMonth, setActiveMonth] = React.useState<any>({
        year: moment().year(),
        month: moment().month(),
        day: moment().day()
    });
    const marked = React.useMemo(() => {
        return {
            [activeDate.format('YYYY-MM-DD')]: {
                selected: true,
                disableTouchEvent: true,
                selectedColor: Colors.background.Base,
                selectedTextColor: '#FFF'
            },
        };
    }, [activeDate]);

    const getDatas = async () => {
        let res = await ContactAPI.bookingsTestLead(detail?.id)
        if (res.Status)
            setData(res.Data.data);
    }

    React.useMemo(() => {
        if (detail?.id)
            getDatas()
    }, [detail])

    const onNewBooking = () => {
        setNewBooking(true)
    }

    React.useMemo(async () => {
        let param = {
            timezone: 'Asia/Ho_Chi_Minh',
            page: 1,
            from: activeDate.startOf('date').utcOffset('+07:00').unix(),
            to: activeDate.endOf('date').utcOffset('+07:00').unix()
        }

        if (activeDate.format('DD/MM/YYYY') === moment().format('DD/MM/YYYY')) {
            param.from = moment().utcOffset("+07:00").unix()
        }

        let res = await ContactAPI.bookingsTest(param)
        if (res.Status && res.Data.data.length > 0) {
            setDataWithDay(res.Data.data[0])
        } else {
            setDataWithDay({
                date: activeDate.format('DD/MM/YYYY'),
                spots: []
            })
        }
    }, [activeDate])

    const onSelectTime = (item) => {
        if (!dataSelect.find(x => x.plan_id === item.plan_id)) {
            setDataSelect([...dataSelect, item])
        } else {
            setDataSelect(dataSelect.filter(x => x.plan_id !== item.plan_id))
        }
    }

    const onCancel = () => {
        setDataSelect([]);
        setNotes('')
        setNewBooking(false)
    }

    const onSubmit = async () => {
        const { uiStore } = useStores();
        let param = {
            lead_id: detail?.id,
            notes: notes,
            plans: dataSelect,
            test_object: 'lead',
            timezone: 'Asia/Ho_Chi_Minh',
        }
        uiStore.showLoading()
        const res = await ContactAPI.createBookingsTest(param)
        uiStore.hideLoading()
        if (res.Status) {
            Toast.show({ title: res.Message, placement: "top", backgroundColor: Colors.primary[1], duration: 3000 })
            onCancel()
        }
    }
    return (
        <View style={styles.container}>
            <Stack>
                <TouchableOpacity style={{ marginBottom: 8 }} onPress={onNewBooking}>
                    <Text style={{ color: Colors.text.Blue }}>Đặt lịch kiểm tra mới</Text>
                </TouchableOpacity>
            </Stack>
            <Hr />
            {isNewBooking &&
                <View style={{ borderBottomWidth: 1, borderColor: Colors.border.Gray }}>
                    <Calendar
                        initialDate={moment().format('YYYY-MM-DD')}
                        minDate={moment().format('YYYY-MM-DD')}
                        current={activeDate?.format('YYYY-MM-DD')}
                        onDayPress={day => {
                            setActiveDate(moment(day.timestamp))
                        }}
                        onMonthChange={month => {
                            setActiveMonth(month);
                        }}
                        markedDates={marked}
                        disableArrowLeft={moment().month() + 1 === activeMonth.month && moment().year() === activeMonth.year}
                    />
                    <Stack marginY={4}>
                        <Text>Chọn khung thời gian {moment(dataWithDay?.date, 'YYYY-MM-DD').format('DD/MM/YYYY')}</Text>
                        <Stack flexDirection={"row"} flexWrap="wrap" marginY={2} space={4}>
                            {dataWithDay?.spots.map((obj) =>
                                <TouchableOpacity
                                    onPress={() => {
                                        onSelectTime(obj)
                                    }}
                                    style={{
                                        padding: 4, borderRadius: 8, borderWidth: 1, borderColor: 'gray', margin: 4,
                                        backgroundColor: dataSelect.find(x => x.plan_id === obj.plan_id) ? Colors.background.Base : '#fff'
                                    }}>
                                    <Text>{moment(obj.start_time).format('HH:mm')} ({obj.slot})</Text>
                                </TouchableOpacity>
                            )}
                            {dataWithDay?.spots.length === 0 &&
                                <Text style={{ marginVertical: 8, fontSize: 12, }}>Không có khung thời gian phù hợp</Text>
                            }
                        </Stack>
                        <TextArea placeholder="Nhập thông tin cơ bản của khách hàng " value={notes} onChangeText={(value) => setNotes(value)}
                            autoCompleteType={undefined} />
                        <Stack flexDirection={"row"} justifyContent="center" alignItems={"center"} paddingY={6}>
                            <TouchableOpacity onPress={onCancel}
                                style={{ borderWidth: 1, marginHorizontal: 8, paddingVertical: 8, paddingHorizontal: 16, borderRadius: 8 }}>
                                <Text>Hủy</Text>
                            </TouchableOpacity>
                            <TouchableOpacity disabled={dataSelect.length === 0} onPress={onSubmit}
                                style={{ marginHorizontal: 8, backgroundColor: Colors.background.Base, paddingVertical: 8, paddingHorizontal: 16, borderRadius: 8 }}>
                                <Text style={{ color: '#fff' }}>Đặt lịch</Text>
                            </TouchableOpacity>
                        </Stack>
                    </Stack>

                </View>
            }


            {
                data.map((item) =>
                    <Stack space={1} borderBottomWidth={1} borderColor="gray.200" paddingY={2}>
                        <Stack flexDirection={'row'}>
                            <Text>{moment(item.start_time, 'YYYY-MM-DD HH:mm:ss').format('HH:mm')} - {moment(item.end_time, 'YYYY-MM-DD HH:mm:ss').format('HH:mm')} {moment(item.start_time, 'YYYY-MM-DD HH:mm:ss').format('DD/MM/YYYY')}</Text>
                            <Text> ({item.status_title})</Text>
                        </Stack>
                        <Text>Kết quả: {item.test_status_title}</Text>
                        <Text>Thông tin: {item.notes}</Text>
                    </Stack>
                )
            }

        </View >
    );
})


const styles = StyleSheet.create({
    container: {
        paddingHorizontal: 16,
        marginBottom: 16,
    },
    tabHeader: {
        height: 35,
        backgroundColor: Colors.background.LightGray2,
        justifyContent: 'space-between',
        alignItems: 'center',
        paddingHorizontal: 16,
        flexDirection: 'row',

    },
    txt: {
        fontSize: 12,
        marginTop: 16,
        marginBottom: 8,
    },
    txtSub: {
        fontSize: 10,
    },
    input: {
        fontSize: 12,
        borderWidth: 1,
        borderColor: Colors.border.GrayIcon,
    },
    btnSuggest: {
        backgroundColor: Colors.background.LightGray2,
        paddingHorizontal: 8,
        paddingVertical: 4,
        marginLeft: 8
    },
    viewSuggest: {
        flexDirection: 'row',
        alignItems: 'center',
        marginTop: 8,
        marginBottom: 16,
    }
})