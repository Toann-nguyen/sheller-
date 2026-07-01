
import { Colors, fontStyles } from "app-assets";
import { useStores } from "app-store";
import { dataTaskAction, dataTimeAction } from "core-assets";
import { ContactModel, CustomerModel } from "core-model";
import { CareOfflineProvider } from "core-modules";
import { CALL_AGAIN_TYPE, TASK_ACTION, TypeAddressOffline } from "core-server";
import { observer } from "mobx-react";
import moment from "moment";
import { Row, Stack, TextArea } from "native-base";
import * as React from 'react';
import { Alert, LayoutAnimation, Text, TouchableOpacity, View } from "react-native";
import BackgroundTimer from 'react-native-background-timer';
import { KeyboardAwareScrollView } from "react-native-keyboard-aware-scroll-view";
import Icon from "react-native-vector-icons/Ionicons";
import { DV_HEIGHT, DV_WIDTH, getStatusBarHeight } from "../../common";
import { CustomSlider, DatePickerCustom, IconBase } from "../../components";
import { CareOfflineMapView } from "./care-offline/care-offline-mapview";
import { CareOfflineMedia } from "./care-offline/care-offline-media";
import styles from './styles/modal-care-offline-container';
export let dataOfflineAddressType = [
    {
        id: TypeAddressOffline.HOME,
        icon: "home-outline",
        name: 'Nhà riêng',
    },
    {
        id: TypeAddressOffline.OFFICE,
        icon: "building-outline",
        name: 'Văn phòng',
    },
    {
        id: TypeAddressOffline.COFFEE,
        icon: "building-outline",
        name: 'Cafe',
    },
    {
        id: TypeAddressOffline.OTHER,
        icon: "building-outline",
        name: 'Khác',
    }
]
interface IProps {
}
export const ModalCareOfflineContainer = observer(({ }: IProps) => {
    const { uiStore } = useStores();
    const [contact, setContact] = React.useState<ContactModel>()
    const [customer, setCustomer] = React.useState<CustomerModel>()
    const scrollViewRef = React.useRef<any>();
    let [data, setData] = React.useState<CareOfflineProvider>(new CareOfflineProvider())

    React.useEffect(() => {
        if (uiStore.careOffline) {
            let temp = new CareOfflineProvider();
            if (uiStore.careOffline?.customer) {
                setCustomer(uiStore.careOffline?.customer);
                temp.customer_id = uiStore.careOffline?.customer?.id;
            }
            if (uiStore.careOffline?.lead) {
                setContact(uiStore.careOffline?.lead);
                temp.lead_id = uiStore.careOffline?.lead?.id;
            }
            setData(temp);
        }
    }, [uiStore.careOffline])

    const scrollToBottom = () => {
        if (scrollViewRef.current) {
            scrollViewRef.current.scrollToEnd({ animated: true });
        }
    };



    const validateStart = () => {
        if (!data.province || !data.district || !data.ward) {
            Alert.alert('Thông báo', "Vui lòng chọn Tỉnh/Thành phố, Quận/Huyện, Phường/Xã")
            return false;
        }
        if (!data.address) {
            Alert.alert('Thông báo', "Vui lòng nhập địa chỉ cụ thể")
            return false;
        }
        if (!data.purpose) {
            Alert.alert('Thông báo', "Vui lòng nhập mục đích")
            return false;
        }
        return true;
    }

    const validateEnd = () => {
        if (data.media.length === 0) {
            Alert.alert('Thông báo', "Vui lòng upload ảnh hoặc ghi âm")
            return false;
        }
        if (!data.content) {
            Alert.alert('Thông báo', "Vui lòng nhập nội dung trao đổi")
            return false;
        }
        return true;
    }

    const onStart = () => {
        if (!validateStart())
            return;
        LayoutAnimation.easeInEaseOut()
        data.step = 2;
        BackgroundTimer.runBackgroundTimer(() => {
            countTimer()
        }, 1000);
        scrollToBottom()
    }

    const onCantMeet = () => {
        if (!validateStart())
            return;
        LayoutAnimation.easeInEaseOut()
        data.status = 0;
        data.step = 3
        scrollToBottom()
    }

    const onEnd = () => {
        if (!validateStart())
            return;
        LayoutAnimation.easeInEaseOut()
        data.step = 3
        BackgroundTimer.stopBackgroundTimer();
        scrollToBottom()
    }

    const onSubmit = async () => {
        if (!validateEnd()) {
            return;
        }
        uiStore.showLoading()
        let res = await data.onSubmit();
        uiStore.hideLoading();
        if (res.Status) {
            Alert.alert('Thông báo', "Đã ghi nhật lần gặp")
            LayoutAnimation.easeInEaseOut();
            uiStore.closeOfflineCare()
        } else {
            Alert.alert('Thông báo', res.Message)
        }
    }


    const countTimer = () => {
        data.timer++;
        let newTotal = JSON.parse(JSON.stringify(data.timer));
        let hour: any = Math.floor(newTotal / 3600);
        let minute: any = Math.floor((newTotal - hour * 3600) / 60);
        let seconds: any = newTotal - (hour * 3600 + minute * 60);
        if (hour < 10)
            hour = "0" + hour;
        if (minute < 10)
            minute = "0" + minute;
        if (seconds < 10)
            seconds = "0" + seconds;
        if (Number(hour) > 0) {
            data.timerViewer = hour + ":" + minute + ":" + seconds;
        } else {
            data.timerViewer = minute + ":" + seconds;
        }
    }

    if (!uiStore.careOffline || !uiStore.careOffline.isActive) return null;
    return (
        <View
            style={{
                position: 'absolute', zIndex: 1, width: DV_WIDTH, height: DV_HEIGHT, backgroundColor: 'white',
                paddingTop: getStatusBarHeight() + 20
            }}
        >
            <View style={{ height: 40, borderBottomWidth: 1, borderColor: Colors.border.Gray, flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between', }}>
                <TouchableOpacity style={{ width: 40, height: 40, justifyContent: "center", alignItems: 'center' }}>
                    <Icon name="chevron-back-outline" size={22} />
                </TouchableOpacity>
                {contact &&
                    <View style={{ flex: 1, justifyContent: 'center', alignItems: 'center' }}>
                        <Text style={fontStyles.titleLarge}>{contact.fullname}</Text>
                    </View>
                }
                {customer &&
                    <View style={{ flex: 1, justifyContent: 'center', alignItems: 'center' }}>
                        <Text style={fontStyles.titleLarge}>{customer.fullname}</Text>
                    </View>
                }
                <TouchableOpacity
                    onPress={() => {
                        LayoutAnimation.easeInEaseOut();
                        uiStore.closeOfflineCare()
                    }}
                    style={{ width: 40, height: 40, justifyContent: "center", alignItems: 'center' }}>
                    <Icon name="close-outline" size={22} />
                </TouchableOpacity>
            </View>
            <KeyboardAwareScrollView bounces={false}
                showsVerticalScrollIndicator={false}
                contentContainerStyle={{
                    padding: 12,
                    paddingBottom: 200,
                }}
                ref={scrollViewRef}
            >
                <Stack space={3}>
                    <Row alignItems={"center"} space={4}>
                        <Text>Thời gian:</Text>
                        <DatePickerCustom
                            onChangeDate={(value: any) => {
                                data.timeCare = value;
                            }}
                            mode="datetime"
                            date={data.timeCare}
                            format="HH:mm DD/MM/YYYY"
                            style={{ borderWidth: 0, borderBottomWidth: 1, height: 20 }}
                            textStyle={{ ...fontStyles.subBase, color: Colors.text.Blue }}
                        />
                    </Row>
                    <CareOfflineMapView data={data} />

                    <Row space={3}>
                        {dataOfflineAddressType.map((item, index) =>
                            <TouchableOpacity key={index}
                                onPress={() => data.address_type = item.id}
                            >
                                <Row space={2} alignItems={"center"} borderWidth={1} rounded={4}
                                    paddingX={2} py={1}
                                    backgroundColor={data.address_type === item.id ? Colors.primary[2] : Colors.text.white}
                                    borderColor={data.address_type === item.id ? Colors.primary[1] : Colors.neutral[2]}
                                >
                                    <IconBase name={item.icon} size={14} color={data.address_type === item.id ? Colors.primary[1] : Colors.neutral[2]} />
                                    <Text style={[fontStyles.sub, { color: data.address_type === item.id ? Colors.primary[1] : Colors.neutral[2] }]}>{item.name}</Text>
                                </Row>
                            </TouchableOpacity>
                        )}
                    </Row>
                    <Stack space={1}>
                        <Text style={fontStyles.title2}>Mục đích:</Text>
                        <TextArea autoCompleteType={undefined}
                            placeholder="Nhập mục đích"
                            placeholderTextColor={Colors.neutral[5]}
                            value={data.purpose}
                            onChangeText={(value) => data.purpose = value}
                        />
                    </Stack>
                    {data.step !== 1 &&
                        <>
                            <CareOfflineMedia data={data} />
                            <Stack space={1}>
                                <Text style={fontStyles.title2}>Nội dung trao đổi:</Text>
                                <TextArea autoCompleteType={undefined}
                                    placeholder="Nhập mục đích"
                                    placeholderTextColor={Colors.neutral[5]}
                                    value={data.content}
                                    onChangeText={(value) => data.content = value}
                                />
                            </Stack>
                            {data.step !== 2 && data.step !== 1 &&
                                <>
                                    <Stack space={2}>
                                        <Text style={fontStyles.title}>Hành động tiếp theo:</Text>
                                        <View style={{ flexDirection: 'row', flexWrap: 'wrap', }}>
                                            {dataTaskAction.map((item, index) =>
                                                <TouchableOpacity key={index} style={[styles.btnSuggest,
                                                data?.todo?.type === item.type && { backgroundColor: Colors.primary[2] }
                                                ]}
                                                    onPress={() => {
                                                        data!.todo!.type = item.type;
                                                        data!.todo!.title = item.label;
                                                        data!.todo!.time = moment().add('hours', 2).format('YYYY-MM-DD HH:mm:ss')
                                                    }}>
                                                    <IconBase name={item.icon} size={12}
                                                        color={data?.todo?.type === item.type ? Colors.primary[1] : Colors.neutral[2]}
                                                    />
                                                    <Text style={[fontStyles.subBase,
                                                    data?.todo?.type === item.type && { color: Colors.primary[1] },
                                                    { marginLeft: 4, }]}>{item.label}</Text>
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
                                                date={moment()}
                                                format="HH:mm DD/MM/YYYY"
                                                style={{ borderWidth: 0, borderBottomWidth: 1, height: 20 }}
                                                textStyle={fontStyles.subBase}
                                            />
                                        </Stack>
                                        <View style={{ flexDirection: 'row', flexWrap: 'wrap', }}>
                                            {dataTimeAction.map((item, index) =>
                                                <TouchableOpacity key={index} style={[styles.btnSuggest,
                                                data?.care_data?.call_again_type === item.type && { backgroundColor: Colors.primary[2] }
                                                ]}
                                                    onPress={() => {
                                                        data!.care_data!.call_again_type = item.type as any;
                                                        data!.todo!.time = item.time.format('YYYY-MM-DD HH:mm:ss')
                                                    }}>
                                                    <Text style={[fontStyles.subBase,
                                                    data?.care_data?.call_again_type === item.type && { color: Colors.primary[1] }
                                                    ]}>{item.label}</Text>
                                                </TouchableOpacity>
                                            )}
                                        </View>

                                    </Stack>
                                </>
                            }
                        </>
                    }
                </Stack>

            </KeyboardAwareScrollView>

            <Stack space={3} p={3} style={{ backgroundColor: '#fff', bottom: 0, paddingBottom: 20, right: 0, left: 0, position: 'absolute', borderTopWidth: 1, borderColor: Colors.border.Gray, shadowOffset: { width: 0, height: 2 }, shadowOpacity: 0.25, shadowRadius: 3.84 }}>
                {data.step === 1 &&
                    <>
                        <TouchableOpacity
                            onPress={onStart}
                            style={{ borderRadius: 4, height: 48, width: '100%', justifyContent: 'center', alignItems: 'center', backgroundColor: Colors.primary[1] }}>
                            <Text style={{ color: Colors.text.white }}>Bắt đầu</Text>
                        </TouchableOpacity>
                        <Row space={4}>
                            <TouchableOpacity
                                onPress={onCantMeet}
                                style={{ flex: 1, borderRadius: 4, height: 48, justifyContent: 'center', alignItems: 'center', borderWidth: 1, borderColor: Colors.semantic[6] }}>
                                <Text style={{ color: Colors.semantic[6] }}>Không gặp được</Text>
                            </TouchableOpacity>
                            <TouchableOpacity
                                onPress={onEnd}
                                style={{ flex: 1, borderRadius: 4, height: 48, justifyContent: 'center', alignItems: 'center', borderWidth: 1, borderColor: Colors.semantic[1] }}>
                                <Text style={{ color: Colors.semantic[1] }}>Đã kết thúc</Text>
                            </TouchableOpacity>
                        </Row>
                    </>
                }
                {data.step === 2 &&
                    <CustomSlider callBack={onEnd}>
                        <Text>{data.timerViewer}</Text>
                    </CustomSlider>
                }
                {data.step === 3 &&
                    <TouchableOpacity
                        onPress={onSubmit}
                        style={{ borderRadius: 4, height: 48, width: '100%', justifyContent: 'center', alignItems: 'center', backgroundColor: Colors.primary[1] }}>
                        <Text style={{ color: Colors.text.white }}>Hoàn thành</Text>
                    </TouchableOpacity>
                }
            </Stack>
        </View>
    );
})
