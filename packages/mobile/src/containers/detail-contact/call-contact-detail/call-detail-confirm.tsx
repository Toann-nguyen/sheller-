import { Colors, Fonts, fontStyles } from "app-assets";
import { DV_HEIGHT, DV_WIDTH, getStatusBarHeight } from "app-common";
import { DatePickerCustom, IconBase, RadioSelect, TrackPlayerComponent } from "app-component";
import { useStores } from "app-store";
import { dataCall, dataTaskAction, dataTimeAction } from "core-assets";
import { ContactModel } from "core-model";
import { CALL_AGAIN_TYPE, CallAPI, CARE_FOR_TYPE, CONFIRM_RESULT_TYPE, ContactAPI, ICare, TASK_ACTION } from "core-server";
import { observer } from 'mobx-react';
import moment from "moment";
import { Stack, TextArea, Toast } from "native-base";
import * as React from 'react';
import { DeviceEventEmitter, LayoutAnimation, ScrollView, StyleSheet, Text, TouchableOpacity, View } from "react-native";
import { LevelContactContainer } from "../level-contact-container";
interface IProps {
    level?: any;
    detail?: ContactModel;
    dataUpdate?: ICare;
}
export const CallDetailConfirm = observer(({ dataUpdate, detail }: IProps) => {
    const { callStore } = useStores();
    const [error, setMessageError] = React.useState<{ message: string, type: string }>()
    let [data, setCare] = React.useState<ICare>(new ICare())
    let [records, setRecords] = React.useState<string[]>([])
    React.useMemo(async () => {
        if (dataUpdate) {
            let res = await CallAPI.getRecord(dataUpdate.care_data?.call_uuid, dataUpdate.care_data?.call_extension_id)
            if (res.Status)
                setRecords(res.Data.data.records)
        }
    }, [dataUpdate])

    React.useEffect(() => {
        data!.care_for_type = CARE_FOR_TYPE.LEAD;
        data!.lead_id = detail?.id;;
        data!.care_data!.lead_level_id = detail?.level?.id;
        data!.care_data!.call_canceled_type = 1;
        data!.care_data!.confirmation_result_type = CONFIRM_RESULT_TYPE.CALL_DISCUSSED;
        data!.care_data!.content_in_call = callStore.note;

    }, [])

    const onValidate = () => {
        LayoutAnimation.easeInEaseOut()
        setMessageError(undefined)
        if (!data?.care_data?.confirmation_result_type) {
            setMessageError({ message: 'Vui lòng chọn trạng thái gọi', type: 'confirmation_result_type' })
            return false;
        }
        if (data?.care_data?.confirmation_result_type === CONFIRM_RESULT_TYPE.CALL_DISCUSSED && !data?.care_data?.content_in_call) {
            setMessageError({ message: 'Vui lòng điền nội dung trao đổi/ghi chú', type: 'content_in_call' })
            return false;
        }
        if (!data?.care_data?.call_again_type) {
            setMessageError({ message: 'Vui lòng chọn thời gian gọi lại', type: 'call_again_type' })
            return false;
        }

        return true;
    }

    const onSubmit = async () => {
        if (!onValidate()) {
            return;
        }

        const { uiStore } = useStores()
        callStore.closeDetail();
        uiStore.showLoading()
        data!.care_data!.care_time = dataUpdate?.created_at
        data!.care_data!.call_from_number = dataUpdate?.care_data?.call_from_number;
        data!.care_data!.call_to_number = dataUpdate?.care_data?.call_to_number;
        data!.care_data!.call_uuid = dataUpdate?.care_data!.call_uuid
        data!.purpose = dataUpdate?.purpose;
        data!.care_type_id = dataUpdate?.care_type_id;
        data!.care_data!.call_extension_id = dataUpdate?.care_data?.call_extension_id;
        if (records.length > 0)
            data!.care_data!.call_record = records[0];
        if (data!.care_data!.confirmation_result_type === "CALL_CANCELED") {
            if (!data?.care_data?.call_canceled_type)
                data!.care_data!.call_canceled_type = 1;
        } else {
            data!.care_data!.call_canceled_type = undefined;
        }
        const res = await ContactAPI.updateCare(dataUpdate?.id, data!)
        uiStore.hideLoading()
        if (res.Status) {
            Toast.show({ title: res.Message, placement: "top", backgroundColor: Colors.primary[1], duration: 3000 })
            DeviceEventEmitter.emit('refreshDetail')
            setCare(new ICare())
        } else {
            setMessageError({ message: res.Message, type: 'all' })
        }

    }
    return (
        <View style={{ backgroundColor: '#fff', width: '100%', height: DV_HEIGHT, flex: 1, paddingTop: getStatusBarHeight() + 12 }}>
            <ScrollView showsVerticalScrollIndicator={false}>
                <Stack px={3}>
                    <Stack alignSelf={"center"} justifyContent="center" alignItems={"center"} space={1}>
                        <Text style={fontStyles.titleLarge}>{callStore.contact?.fullname}</Text>
                        <Text style={fontStyles.title}>{callStore.phone}</Text>
                    </Stack>

                    {records.length > 0 && records.map((item, index) =>
                        <TrackPlayerComponent style={{ marginVertical: 12 }} url={item} />
                    )}
                    {error?.type === 'all' &&
                        <Text style={styles.txtError}>{error?.message}</Text>
                    }
                    <Stack space={2}>
                        <Text style={fontStyles.title}>Cuộc gọi:</Text>
                        <View style={{ flexDirection: 'row', flexWrap: 'wrap', }}>
                            {dataCall.map((item, index) =>
                                <TouchableOpacity key={index} style={[styles.btnSuggest, data?.care_data?.confirmation_result_type === item.type && { backgroundColor: Colors.primary[2] }]}
                                    onPress={() => {
                                        LayoutAnimation.easeInEaseOut()
                                        data!.care_data!.confirmation_result_type = item.type as any;
                                    }}>
                                    <IconBase name={item.icon} size={12} color={data?.care_data?.confirmation_result_type === item.type ? Colors.primary[1] : Colors.neutral[2]} />
                                    <Text style={[fontStyles.subBase, { marginLeft: 4, color: data?.care_data?.confirmation_result_type === item.type ? Colors.primary[1] : Colors.neutral[2] }]}>{item.label}</Text>
                                </TouchableOpacity>
                            )}
                        </View>
                        {error?.type === 'confirmation_result_type' &&
                            <Text style={styles.txtError}>{error?.message}</Text>
                        }

                        {data!.care_data!.confirmation_result_type === CONFIRM_RESULT_TYPE.CALL_CANCELED &&
                            <View style={{ flexDirection: 'row', alignItems: 'center' }}>
                                <Text style={fontStyles.sub}>Do:  </Text>
                                <RadioSelect
                                    isChecked={data!.care_data!.call_canceled_type === 1}
                                    labelStyle={fontStyles.sub}
                                    label="Không nhấc máy"
                                    onPress={() => { data!.care_data!.call_canceled_type = Number(1) }} />
                                <View style={{ width: 12 }} />
                                <RadioSelect
                                    isChecked={data!.care_data!.call_canceled_type === 2}
                                    labelStyle={fontStyles.sub}
                                    label="Bấm nhầm số"
                                    onPress={() => { data!.care_data!.call_canceled_type = Number(2) }} />
                            </View>
                        }
                    </Stack>
                    <Stack space={2}>
                        <Text style={[styles.txt]}>Nội dung trao đổi/ghi chú</Text>
                        <TextArea autoCompleteType={undefined} placeholder="Nhập nội dung trao đổi trong lần gọi này"
                            onChangeText={(value) => { data!.care_data!.content_in_call = value }}
                            value={data?.care_data?.content_in_call}
                        />
                        {error?.type === 'content_in_call' &&
                            <Text style={styles.txtError}>{error?.message}</Text>
                        }
                    </Stack>
                    <Stack marginX={-3}>
                        <LevelContactContainer detail={detail}
                            onSelectLevel={(item) => {
                                data!.care_data!.lead_level_id = item.id
                            }}
                            activeLevelId={data!.care_data!.lead_level_id}
                        />
                    </Stack>
                    <Stack space={2}>
                        <Text style={fontStyles.title}>Hành động tiếp theo:</Text>
                        <View style={{ flexDirection: 'row', flexWrap: 'wrap', }}>
                            {dataTaskAction.map((item, index) =>
                                <TouchableOpacity key={index} style={[styles.btnSuggest, data?.todo?.type === item.type && { backgroundColor: Colors.primary[2] }]}
                                    onPress={() => {
                                        data!.todo!.type = item.type;
                                        data!.todo!.title = item.label;
                                        data!.todo!.time = moment().add('hours', 2).format('YYYY-MM-DD HH:mm:ss')
                                    }}>
                                    <IconBase name={item.icon} size={12} color={data?.todo?.type === item.type ? Colors.primary[1] : Colors.neutral[2]} />
                                    <Text style={[fontStyles.subBase, data?.todo?.type === item.type && { color: Colors.primary[1] }, { marginLeft: 4, }]}>{item.label}</Text>
                                </TouchableOpacity>
                            )}
                        </View>
                        {data.todo?.type === TASK_ACTION.OTHER &&
                            <TextArea autoCompleteType={null}
                                value={data.todo?.title}
                                onChangeText={(value) => { data.todo!.title = value }}
                            />
                        }
                        <Stack flexDirection={"row"} alignItems="center" >
                            <Text style={fontStyles.title}>Vào lúc: </Text>
                            <DatePickerCustom onChangeDate={(value: any) => {
                                data!.todo!.time = value.format('YYYY-MM-DD HH:mm:ss')
                                data!.care_data!.call_again_type = CALL_AGAIN_TYPE.OTHER;
                            }}
                                date={moment(data!.todo!.time, 'YYYY-MM-DD HH:mm:ss')}
                                format="HH:mm DD/MM/YYYY"
                                style={{ borderWidth: 0, borderBottomWidth: 1, height: 20 }}
                                textStyle={fontStyles.subBase}
                            />
                        </Stack>
                        <View style={{ flexDirection: 'row', flexWrap: 'wrap', }}>
                            {dataTimeAction.map((item, index) =>
                                <TouchableOpacity key={index} style={[styles.btnSuggest, data?.care_data?.call_again_type === item.type && { backgroundColor: Colors.primary[2] }]}
                                    onPress={() => {
                                        data!.care_data!.call_again_type = item.type as any;
                                        data!.todo!.time = item.time.format('YYYY-MM-DD HH:mm:ss')
                                    }}>
                                    <Text style={[fontStyles.subBase, data?.care_data?.call_again_type === item.type && { color: Colors.primary[1] }]}>{item.label}</Text>
                                </TouchableOpacity>
                            )}
                        </View>
                        {error?.type === 'call_again_type' &&
                            <Text style={styles.txtError}>{error?.message}</Text>
                        }
                    </Stack>
                </Stack>
            </ScrollView>
            <Stack position={'absolute'} padding={3} paddingBottom={5} left={0} right={0} bottom={0} shadow={3} backgroundColor="#fff">
                <TouchableOpacity style={styles.btnSubmit} onPress={onSubmit}>
                    <Text style={{ color: "#fff", fontFamily: Fonts.family.SFProDisplay, fontSize: 16, fontWeight: '500' }}>Xác nhận</Text>
                </TouchableOpacity>
            </Stack>
        </View>
    );
})


const styles = StyleSheet.create({
    container: {
        marginTop: 16,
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
    },
    txtSub: {
        fontSize: 10,
    },
    viewSuggest: {
        flexDirection: 'row',
        alignItems: 'center',
        marginTop: 8,

    },
    viewOther: {
        marginTop: 24,
    },
    btnType: {
        width: '20%',
        height: 60,
        justifyContent: 'center',
        alignItems: 'center',
        borderWidth: 1,
        borderRadius: 8,
        borderColor: Colors.border.Gray
    },
    iconType: {
        width: 30,
        height: 30,
        resizeMode: 'contain'
    },
    btnActionCall: {
        borderRadius: 4,
        flexDirection: 'row',
        height: 32,
        paddingHorizontal: 4,
        marginBottom: 8,
        marginRight: 8,
        backgroundColor: Colors.background2[1],
        justifyContent: 'center',
        alignItems: 'center',
    },
    txtError: {
        // textAlign: 'center',
        color: Colors.semantic[1], marginBottom: 12,
        fontWeight: '500',
        fontSize: 12
    },
    btnLevel: {
        borderRadius: 4,
        justifyContent: 'center',
        alignItems: 'center',
        marginBottom: 8,
        paddingVertical: 8,
        marginHorizontal: 4,
        width: (DV_WIDTH - 40) / 3,
        borderColor: Colors.primary[1]
    },
    btnSubmit: {
        width: '100%',
        justifyContent: 'center',
        alignItems: 'center',
        backgroundColor: Colors.primary[1],
        height: 48,
        borderRadius: 4,
    },
    btnSuggest: {
        backgroundColor: Colors.background2[1],
        paddingHorizontal: 8,
        // paddingVertical: 4,
        marginRight: 8,
        marginBottom: 8,
        borderRadius: 4,
        // marginLeft: 8,
        height: 28,
        justifyContent: 'center',
        alignItems: 'center',
        flexDirection: 'row',
    },
})