import { Colors, fontStyles } from "app-assets";
import { DV_HEIGHT, DV_WIDTH } from "app-common";
import { useStores } from "app-store";
import { CARE_FOR_TYPE, ContactAPI, ICare } from "core-server";
import { observer } from "mobx-react";
import { Stack } from "native-base";
import * as React from 'react';
import { DeviceEventEmitter, Text, TouchableOpacity, View } from "react-native";
import { KeyboardAwareScrollView } from "react-native-keyboard-aware-scroll-view";
import ReactNativeModal from "react-native-modal";
import Icon from "react-native-vector-icons/Ionicons";
import { CallDetailConfirm } from "./call-contact-detail/call-detail-confirm";
import { CallDetailWithPhone } from "./call-contact-detail/call-detail-with-phone";
import styles from "./styles/detail-contact-call";
interface IProps {
}
export const ModalPeopleCall = React.forwardRef(({ }: IProps, ref) => {
    const { callStore, uiStore } = useStores();
    const [dataUpdate, setDataUpdate] = React.useState<ICare>()
    const [disabledClose, setDisabledClose] = React.useState(false);
    let infoContact = callStore.contact;

    const close = () => {
        if (disabledClose) return;
        callStore.closeDetail();
    }

    React.useEffect(() => {
        let eventRefresh = DeviceEventEmitter.addListener("endCall", () => {
            // setActiveCalling(false)
            getCallHistory()
        })
        return () => {
            eventRefresh.remove()
        }
    }, [])

    const getCallHistory = async () => {
        const { callStore } = useStores();
        let infoContact = callStore.contact;
        let res = await ContactAPI.historyCall(infoContact?.id, CARE_FOR_TYPE.LEAD)
        if (res.Status && res.Data) {
            setDataUpdate(res?.Data?.data)
            if (res?.Data?.data && !res?.Data?.data?.care_data?.is_confirmed_by_user) {
                setDisabledClose(true)
            } else {
                setDisabledClose(false)
            }
        } else {
            setDisabledClose(false)
        }
    }

    React.useMemo(async () => {
        if (!infoContact?.id) return;
        uiStore.showLoading()
        await getCallHistory()
        uiStore.hideLoading()
    }, [infoContact?.id])

    return (

        <ReactNativeModal isVisible={callStore.isOpenDetail && callStore.contact !== undefined} style={{ margin: 0, flex: 1, justifyContent: 'flex-end' }}
            deviceHeight={DV_HEIGHT}
            deviceWidth={DV_WIDTH}
            onBackButtonPress={close}
            onBackdropPress={close}
        >
            {callStore.isOpenDetail && callStore.contact !== undefined &&
                <View>
                    <KeyboardAwareScrollView bounces={false}>
                        {dataUpdate && !dataUpdate?.care_data?.is_confirmed_by_user ?
                            <CallDetailConfirm dataUpdate={dataUpdate} detail={infoContact} />
                            :
                            <View style={styles.container}>
                                <Stack alignItems={"center"} justifyContent="space-between" flexDirection={'row'} p={3}>
                                    <TouchableOpacity onPress={close} style={{ width: 40 }} disabled={disabledClose}>
                                        {!disabledClose &&
                                            <Icon name="close" size={20} color={Colors.neutral[2]} />
                                        }
                                    </TouchableOpacity>
                                    <Text style={fontStyles.titleLarge}>Chăm sóc/Gọi điện</Text>
                                    <View style={{ width: 40 }} />
                                </Stack>
                                <CallDetailWithPhone onDisabledClose={(value) => setDisabledClose(value)} detail={infoContact} level={callStore.level} phone={callStore.phone || callStore.contact?.phone_number} />
                            </View>
                        }
                    </KeyboardAwareScrollView>
                </View>
            }
        </ReactNativeModal>

    );
})

export const ModalPeopleCallDetail = observer(ModalPeopleCall);