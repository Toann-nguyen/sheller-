import { Colors, fontStyles, Images } from "app-assets";
import { DV_WIDTH } from "app-common";
import { DatePickerCustom, IconBase, InputEditing } from "app-component";
import { dataCallOther, dataSuggest, dataTaskAction, dataTimeAction, hitSlop } from "core-assets";
import { ContactModel } from "core-model";
import { CALL_AGAIN_TYPE, CARE_FOR_TYPE, CARE_TYPE, CONFIRM_RESULT_TYPE, ContactAPI, ICare, TASK_ACTION } from "core-server";
import { observer } from 'mobx-react';
import moment from "moment";
import { Input, Stack, TextArea, Toast } from "native-base";
import * as React from 'react';
import { DeviceEventEmitter, Image, Keyboard, LayoutAnimation, ScrollView, StyleSheet, Text, TouchableOpacity, View } from "react-native";
import Icon from "react-native-vector-icons/Ionicons";
import { LevelContactContainer } from "../level-contact-container";
const dataTypes = [
    {
        label: "Facebook",
        type: 15,
        iconActive: Images.iconFacebook,
        icon: Images.iconFacebookOutline,
    },
    {
        label: "Zalo",
        type: 14,
        iconActive: Images.iconZalo,
        icon: Images.iconZaloOutline,
    },
    // {
    //     label: "Telegram",
    //     type: 15,
    //     iconActive: Images.iconTelegram,
    //     icon: Images.iconTelegramOutline,
    // },
    // {
    //     label: "Wechat",
    //     type: 15,
    //     iconActive: Images.iconWechat,
    //     icon: Images.iconWechatOutline,
    // },
    {
        label: "Line",
        type: 16,
        iconActive: Images.iconLine,
        icon: Images.iconLineOutline,
    },
    {
        label: "Khác",
        type: 17,
        icon: Images.iconOther,
        iconActive: Images.iconOther,
    }
]
interface IProps {
    detail?: ContactModel;
}
export const CallDetailSocialContainer = observer(({ detail }: IProps) => {
    const [error, setMessageError] = React.useState<{ message: string, type: string }>()
    const [data, setData] = React.useState<ICare>(new ICare())
    const [selectSuggest, setSelectSuggest] = React.useState<string[]>([])
    const [keyboardStatus, setKeyboardStatus] = React.useState<boolean>(false);
    React.useEffect(() => {
        const showSubscription = Keyboard.addListener("keyboardDidShow", () => {
            LayoutAnimation.easeInEaseOut();
            setKeyboardStatus(true);
        });
        const hideSubscription = Keyboard.addListener("keyboardDidHide", () => {
            LayoutAnimation.easeInEaseOut();
            setKeyboardStatus(false);
        });

        return () => {
            showSubscription.remove();
            hideSubscription.remove();
        };
    }, []);


    React.useEffect(() => {
        data!.care_type_id = 15;
        data.care_data!.lead_level_id = detail?.level?.id;
        data!.care_for_type = CARE_FOR_TYPE.LEAD;
        data!.lead_id = detail?.id;
        data!.care_data!.confirmation_result_type = CONFIRM_RESULT_TYPE.CALL_DISCUSSED;

    }, [detail])

    const onValidate = () => {
        LayoutAnimation.easeInEaseOut()
        setMessageError(undefined)

        if (!data?.care_type_id) {
            setMessageError({ type: 'care_type_id', message: 'Vui lòng chọn phương thức' })
            return false;
        }
        if (data?.care_type_id === CARE_TYPE.CALL_OTHER_METHOD && !data?.care_data?.care_type_other_name) {
            setMessageError({ type: 'care_type_id', message: 'Vui lòng nhập phương thức khác' })
            return false;
        }
        if (!data?.purpose || selectSuggest.length === 0) {
            setMessageError({ type: 'purpose', message: 'Vui lòng nhập mục đích' })
            return false;
        }
        if (!data?.care_data?.confirmation_result_type) {
            setMessageError({ type: 'confirmation_result_type', message: 'Vui lòng chọn trạng thái gọi' })
            return false;
        }
        if (!data?.care_data?.call_again_type) {
            setMessageError({ type: 'call_again_type', message: 'Vui lòng chọn thời gian gọi lại' })
            return false;
        }
        if (data?.care_data?.confirmation_result_type === CONFIRM_RESULT_TYPE.CALL_DISCUSSED && !data?.care_data?.content_in_call) {
            setMessageError({ type: 'content_in_call', message: 'Vui lòng nhập nội dung trao đổi/ghi chú' })
            return false;
        }
        return true;
    }

    const onSubmit = async () => {
        if (!onValidate()) {
            return;
        }
        // const { uiStore } = useStores()
        // uiStore.showLoading()
        let purpose = "";
        if (selectSuggest.length > 0) {
            purpose = selectSuggest.join(', ')
        }
        if (data.purpose) {
            purpose = purpose + ", " + data.purpose
        }
        data.purpose = purpose;
        const res = await ContactAPI.care(data!)
        // uiStore.hideLoading()

        if (res.Status) {
            Toast.show({ title: res.Message, placement: "top", backgroundColor: Colors.primary[1], duration: 3000 })
            DeviceEventEmitter.emit('refreshDetail')

        } else {
            setMessageError({ type: 'all', message: res.Message })
        }
    }

    return (
        <>
            <ScrollView showsVerticalScrollIndicator={false}
                bounces={false}
                contentContainerStyle={{ paddingBottom: 100 }}
            >
                <Stack paddingX={3} space={3} style={styles.container}>
                    {error?.type === 'all' &&
                        <Text style={styles.txtError}>{error?.message}</Text>
                    }
                    <Stack space={2}>
                        <Text style={fontStyles.title}>Mạng xã hội</Text>
                        <View style={{ flexDirection: 'row', alignItems: 'center', }}>
                            {dataTypes.map((item, index) =>
                                <TouchableOpacity key={index} style={[styles.btnType, data?.care_type_id === item.type && { backgroundColor: Colors.primary[2] }]}
                                    onPress={() => {
                                        data!.care_type_id = item.type
                                    }}
                                >
                                    <Image source={data?.care_type_id === item.type ? item.iconActive : item.icon} style={data?.care_type_id === item.type ? styles.iconTypeActive : styles.iconType} />
                                    <Text style={fontStyles.subBase}>{item.label}</Text>
                                </TouchableOpacity>
                            )}
                        </View>
                        {data?.care_type_id === CARE_TYPE.CALL_OTHER_METHOD &&
                            <View style={{ marginBottom: 16, }} >
                                <Input placeholder="Nhập tên phương thức khác"
                                    variant={'underlined'}
                                    onChangeText={(value) => { data!.care_data!.care_type_other_name = value }}
                                    value={data?.care_data?.care_type_other_name}
                                    autoCorrect={false}
                                />
                            </View>
                        }
                        {error?.type === 'care_type_id' &&
                            <Text style={styles.txtError}>{error?.message}</Text>
                        }
                    </Stack>
                    <Stack space={2}>
                        <Text style={fontStyles.title}>Liên kết người dùng</Text>
                        <InputEditing placeholder="Nhập liên kết người dùng"
                            onChangeText={(value) => { data!.purpose = value }}
                            style={fontStyles.sub}
                            styleText={fontStyles.txtSubLink}
                            variant="underlined"
                            openLink
                            styleView={{ justifyContent: 'space-between' }}
                        />
                    </Stack>
                    <Stack>
                        <Stack>
                            <Text style={fontStyles.title}>Mục đích:</Text>
                            {selectSuggest.length > 0 &&
                                <Stack flexDirection={'row'} marginTop={2} flexWrap="wrap">
                                    {selectSuggest.map((item) =>
                                        <View style={{
                                            borderWidth: 1, borderRadius: 4, paddingHorizontal: 8, paddingVertical: 4, borderColor: Colors.neutral[2],
                                            marginRight: 8, marginBottom: 8,
                                        }}>
                                            <Text style={fontStyles.subBase}>{item}</Text>
                                            <TouchableOpacity hitSlop={hitSlop} style={{ position: 'absolute', right: -5, top: -5 }}
                                                onPress={() => {
                                                    LayoutAnimation.easeInEaseOut();
                                                    setSelectSuggest(selectSuggest.filter(x => x !== item))
                                                }}
                                            >
                                                <Icon name="close-circle" size={14} color={Colors.semantic[1]} />
                                            </TouchableOpacity>
                                        </View>
                                    )}
                                </Stack>
                            }
                            <Input placeholder="Nhập mục đích"
                                onChangeText={(value) => { data!.purpose = value }}
                                variant="underlined"
                                autoCorrect={false}
                            />
                            {error?.type === 'purpose' &&
                                <Text style={styles.txtError}>{error?.message}</Text>
                            }
                        </Stack>
                        <View style={styles.viewSuggest}>
                            <ScrollView horizontal showsHorizontalScrollIndicator={false}>
                                <View style={{ flexDirection: 'row', flexWrap: 'wrap', width: DV_WIDTH * 1.1, marginTop: 8, }}>
                                    {dataSuggest.map((item, index) =>
                                        <TouchableOpacity key={index} style={styles.btnSuggest} onPress={() => {
                                            if (selectSuggest.length === 0 || selectSuggest.find(x => x !== item)) {
                                                LayoutAnimation.easeInEaseOut();
                                                setSelectSuggest([...selectSuggest, item])
                                            }

                                        }}>
                                            <Text style={fontStyles.subBase} key={index}>{item}</Text>
                                        </TouchableOpacity>
                                    )}
                                </View>
                            </ScrollView>
                        </View>
                    </Stack>
                    <Stack space={2}>
                        <Text style={fontStyles.title}>Chăm sóc</Text>
                        <View style={{ flexDirection: 'row', flexWrap: 'wrap', }}>
                            {dataCallOther.map((item, index) =>
                                <TouchableOpacity key={index} style={[styles.btnSuggest, data?.care_data?.confirmation_result_type === item.type && { backgroundColor: Colors.primary[2] }]}
                                    onPress={() => {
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
                    </Stack>
                    <Stack space={2}>
                        <Text style={fontStyles.title}>Note/Nội dung trao đổi:</Text>
                        <TextArea autoCompleteType={undefined} placeholder="Nhập nội dung trao đổi trong lần gọi này"
                            onChangeText={(value) => { data!.care_data!.content_in_call = value }}
                            value={data?.care_data?.content_in_call}
                        />
                        {error?.type === 'content_in_call' &&
                            <Text style={styles.txtError}>{error?.message}</Text>
                        }
                    </Stack>
                    {detail &&
                        <View style={{ marginHorizontal: -12 }}>
                            <LevelContactContainer detail={detail}
                                onSelectLevel={(item) => {
                                    data!.care_data!.lead_level_id = item.id
                                }}
                                activeLevelId={data!.care_data!.lead_level_id}
                            />
                        </View>
                    }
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
                                textStyle={fontStyles.sub}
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
            </ScrollView >
            {!keyboardStatus &&
                <Stack backgroundColor={"#fff"} shadow={3} padding={3} paddingBottom={5} style={{ position: 'absolute', bottom: 0, left: 0, right: 0, }}>
                    <TouchableOpacity style={styles.btnSubmit} onPress={onSubmit}>
                        <Text style={fontStyles.txtWhiteLarge}>Xác nhận</Text>
                    </TouchableOpacity>
                </Stack>
            }
        </>
    );
})


const styles = StyleSheet.create({
    modalContent: {
        justifyContent: 'flex-end',
        width: '100%',
        height: '100%',
    },
    container: {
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
        marginTop: 8,
    },
    viewOther: {
        marginTop: 24,
    },
    btnType: {
        height: 20,
        justifyContent: 'center',
        alignItems: 'center',
        flexDirection: 'row',
        backgroundColor: Colors.background2[2],
        paddingHorizontal: 6,
        marginRight: 8,
    },
    iconType: {
        width: 12,
        height: 12,
        resizeMode: 'contain',
        marginRight: 4,
    },
    iconTypeActive: {
        width: 12,
        height: 12,
        resizeMode: 'contain',
        marginRight: 4,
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
    btnSubmit: {
        // width: '100%',
        justifyContent: 'center',
        alignItems: 'center',
        backgroundColor: Colors.primary[1],
        height: 48,
        borderRadius: 4,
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
})