import { Colors, Fonts, fontStyles } from "app-assets";
import { DV_WIDTH } from "app-common";
import { useStores } from "app-store";
import { CALL_STATUS, dataSuggestPurposeCall, hitSlop } from "core-assets";
import { ContactModel } from "core-model";
import { CARE_FOR_TYPE, CARE_TYPE, ContactAPI, ICare } from "core-server";
import { ICallAccount, useCoreStores } from "core-store";
import { observer } from 'mobx-react';
import { Input, Stack } from "native-base";
import * as React from 'react';
import { Keyboard, LayoutAnimation, ScrollView, StyleSheet, Text, TouchableOpacity, View } from "react-native";
import Icon from "react-native-vector-icons/Ionicons";
import { callService } from "../../../services/CallService";
interface IProps {
    detail?: ContactModel;
    level?: any;
    phone?: string;
    onDisabledClose: (value) => void;
}
export const CallDetailWithPhone = observer(({ phone, detail }: IProps) => {
    const [phoneSelectFrom, setPhoneSelectFrom] = React.useState<ICallAccount>()
    const [selectSuggest, setSelectSuggest] = React.useState<string[]>([])
    const { callStore } = useStores();
    const { sessionStore } = useCoreStores();

    const [data, setData] = React.useState<ICare>(new ICare());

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
        data.lead_id = detail?.id;
        data!.care_for_type = CARE_FOR_TYPE.LEAD;
        data!.care_data!.lead_level_id = detail?.level?.id;
        setPhoneSelectFrom(callStore.phone_default);
        callStore.phone = phone;
    }, [detail, phone])



    const onCall = async () => {
        callStore.phone_selection = phoneSelectFrom;
        await callStore.onINVITECall(detail, callStore.phone);
        setTimeout(async () => {
            callService.onCall(callStore.phone!)
        }, 400)

        let purpose = "";
        if (selectSuggest.length > 0) {
            purpose = selectSuggest.join(', ')
        }
        if (data.purpose) {
            purpose = purpose + ", " + data.purpose
        }

        let param: ICare = {
            lead_id: detail?.id,
            care_for_type: CARE_FOR_TYPE.LEAD,
            care_type_id: CARE_TYPE.CALL,
            purpose: purpose,
            care_data: {
                lead_level_id: data!.care_data!.lead_level_id,
                call_uuid: callStore.callId,
                call_extension_id: phoneSelectFrom?.id,
                call_from_number: phoneSelectFrom?.username,
                call_to_number: callStore.phone,

            }
        }
        const res = await ContactAPI.care(param)
        if (res.Status) {
            callStore.dataCare = res.Data.data;
        }
        // setDataUpdate(res.Data.data);
    }

    const onSelectPhone = (item) => {
        setPhoneSelectFrom(item)
    }

    return (
        <>

            {(callStore.status !== CALL_STATUS.INVITE && callStore.status !== CALL_STATUS.CALLING && callStore.status !== CALL_STATUS.CALLED) &&
                <>
                    <ScrollView contentContainerStyle={{ padding: 12 }}>
                        <View style={styles.container}>
                            <Stack space={2} alignSelf="flex-start">
                                <Text style={fontStyles.title}>Gọi đến số điện thoại của khách:</Text>
                                <Stack space={2} alignSelf="flex-start">
                                    <TouchableOpacity
                                        onPress={() => callStore.phone = detail?.phone_number}
                                        style={callStore.phone === detail?.phone_number ? styles.btnPhoneActive : styles.btnPhone}>
                                        <Text style={callStore.phone === detail?.phone_number ? fontStyles.primary : fontStyles.txtNormal}>SĐT 1: {detail?.phone_number}</Text>
                                    </TouchableOpacity>
                                    {detail?.phone_number2 &&
                                        <TouchableOpacity
                                            onPress={() => callStore.phone = detail?.phone_number2}
                                            style={callStore.phone === detail?.phone_number2 ? styles.btnPhoneActive : styles.btnPhone}>
                                            <Text style={callStore.phone === detail?.phone_number2 ? fontStyles.primary : fontStyles.txtNormal}>SĐT 2: {detail?.phone_number2}</Text>
                                        </TouchableOpacity>
                                    }
                                    {detail?.phone_number3 &&
                                        <TouchableOpacity
                                            onPress={() => callStore.phone = detail?.phone_number3}
                                            style={callStore.phone === detail?.phone_number3 ? styles.btnPhoneActive : styles.btnPhone}>
                                            <Text style={callStore.phone === detail?.phone_number3 ? fontStyles.primary : fontStyles.txtNormal}>SĐT 3: {detail?.phone_number3}</Text>
                                        </TouchableOpacity>
                                    }
                                </Stack>
                            </Stack>
                            <Stack space={2} alignSelf="flex-start" marginTop={4}>
                                <Text style={fontStyles.title}>Sử dụng số để gọi đi</Text>
                                <Stack space={2} alignSelf="flex-start">
                                    {sessionStore.profile?.call_accounts && sessionStore.profile?.call_accounts.filter(x => x.api_version === "v2").map((item, index) =>
                                        <TouchableOpacity key={index} style={phoneSelectFrom?.id === item.id ? styles.btnPhoneActive : styles.btnPhone}
                                            onPress={() => onSelectPhone(item)}
                                        >
                                            <Text style={phoneSelectFrom?.id === item.id ? fontStyles.primary : fontStyles.txtNormal}>SĐT {index + 1}: {item.username}</Text>
                                        </TouchableOpacity>
                                    )}
                                </Stack>
                            </Stack>
                            <Stack marginTop={4}>
                                <Text style={fontStyles.title}>Mục đích:</Text>
                                {selectSuggest.length > 0 &&
                                    <Stack flexDirection={'row'} marginTop={2} flexWrap="wrap">
                                        {selectSuggest.map((item) =>
                                            <View style={{
                                                borderWidth: 1, borderRadius: 4, paddingHorizontal: 8, paddingVertical: 4, borderColor: Colors.neutral[2],
                                                marginRight: 8, marginBottom: 8,
                                            }}>
                                                <Text style={fontStyles.sub}>{item}</Text>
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
                                    onChangeText={(value) => { data!.purpose = value; }}
                                    value={data?.purpose}
                                    variant="underlined"
                                    autoCorrect={false}
                                />
                            </Stack>
                            <View style={styles.viewSuggest}>
                                <Text style={styles.txtSub}>Gợi ý: </Text>
                                <ScrollView horizontal showsHorizontalScrollIndicator={false}>
                                    <View style={{ flexDirection: 'row', flexWrap: 'wrap', width: DV_WIDTH * 1.1, marginTop: 8, }}>
                                        {dataSuggestPurposeCall.map(x => x.name).map((item, index) =>
                                            <TouchableOpacity key={index} style={styles.btnSuggest} onPress={() => {
                                                if (selectSuggest.length === 0 || selectSuggest.find(x => x !== item)) {
                                                    LayoutAnimation.easeInEaseOut();
                                                    setSelectSuggest([...selectSuggest, item])
                                                }

                                            }}>
                                                <Text style={styles.txtSub} key={index}>{item}</Text>
                                            </TouchableOpacity>
                                        )}
                                    </View>
                                </ScrollView>
                            </View>
                        </View>
                    </ScrollView>
                    {!keyboardStatus &&
                        <Stack position={'absolute'} bottom={16} left={0} right={0} >
                            <TouchableOpacity style={[
                                styles.btnCall,
                                (!data?.purpose && selectSuggest.length === 0) && { backgroundColor: Colors.neutral[3] }
                            ]}
                                onPress={() => { onCall() }}
                                disabled={!data?.purpose && selectSuggest.length === 0}
                            >
                                <Icon name="call" size={24} color="#fff" />
                                {/* <Text style={{ color: "#fff", fontFamily: Fonts.family.SFProDisplay, fontSize: 16, fontWeight: '500' }}>Gọi điện</Text> */}
                            </TouchableOpacity>
                        </Stack>
                    }
                </>
            }
        </>
    );
})


const styles = StyleSheet.create({
    modalContent: {
        justifyContent: 'flex-end',
        backgroundColor: 'red',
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
    },
    viewSuggest: {
        marginTop: 8,
    },
    viewOther: {
        marginTop: 24,
    },
    btnCall: {
        width: 56,
        height: 56,
        borderRadius: 28,
        justifyContent: 'center',
        alignItems: 'center',
        backgroundColor: Colors.primary[1],
        alignSelf: 'center',
    },
    btnCalling: {
        width: '100%',
        justifyContent: 'center',
        alignItems: 'center',
        backgroundColor: Colors.background.Red,
        height: 48,
        borderRadius: 4,
    },
    txtTitle: {
        color: Colors.text.black,
        fontWeight: '600',
        fontSize: 16,
        fontFamily: Fonts.family.SFProDisplay
    },
    btnPhone: {
        // height: 20,
        justifyContent: 'center',
        alignItems: 'center',
        backgroundColor: Colors.background2[2],
        paddingHorizontal: 12,
        borderRadius: 4,
        paddingVertical: 4,
    },
    btnPhoneActive: {
        // height: 20,
        justifyContent: 'center',
        alignItems: 'center',
        backgroundColor: Colors.primary[2],
        paddingHorizontal: 12,
        paddingVertical: 4,
        borderRadius: 4,
    }
})