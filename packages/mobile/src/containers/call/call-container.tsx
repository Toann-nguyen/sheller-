
import { observer } from 'mobx-react';
import React, { useEffect, useImperativeHandle, useMemo, useRef, useState } from 'react';
import { Animated, AppState, DeviceEventEmitter, Image, Keyboard, LayoutAnimation, Platform, StyleSheet, Text, TouchableOpacity, View } from 'react-native';

import { Colors, fontStyles, Images } from 'app-assets';
import { getStatusBarHeight, tronLog } from 'app-common';
import { IconBase } from 'app-component';
import { initStores, useStores } from 'app-store';
import { CALL_STATUS, hitSlop } from "core-assets";
import { cacheService } from 'core-service';
import { useCoreStores } from 'core-store';
import { Stack, TextArea } from 'native-base';
import BackgroundTimer from 'react-native-background-timer';
import RNCallKeep from 'react-native-callkeep';
import InCallManager from 'react-native-incall-manager';
import IncomingCall from 'react-native-incoming-call';
import { KeyboardAwareScrollView } from 'react-native-keyboard-aware-scroll-view';
import Icon from 'react-native-vector-icons/Ionicons';
import Icon2 from 'react-native-vector-icons/MaterialCommunityIcons';
import VoipPushNotification from 'react-native-voip-push-notification';
import { LevelContactContainer } from '../detail-contact/level-contact-container';
interface IProps {

}
const Call = React.forwardRef(({ }: IProps, ref) => {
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

    useEffect(() => {
        const { callStore } = useStores();
        callStore.phone_default = cacheService.phone_default;
    }, [cacheService.phone_default])

    const appState = useRef(AppState.currentState);
    const [appStateVisible, setAppStateVisible] = useState(appState.current);
    let { callStore } = useStores();
    let { sessionStore } = useCoreStores()

    const answerCall = async ({ callUUID }) => {
        callStore.callKeepUUID = callUUID;
        callStore.status = CALL_STATUS.INCOMING_CONNECTING;
        BackgroundTimer.setTimeout(() => {
            onAnswer()
        }, 3000);
    };

    const didReceiveStartCallAction = ({ handle }) => {
        console.log('didReceiveStartCallAction', handle)
    };

    const endCall = ({ callUUID }) => {
        RNCallKeep.endCall(callUUID)
        callStore.onReject();
    };

    const onDidDisplayIncomingCall = (res) => {
        if (res) {
            callStore.incomingInfo = {
                name: res.handle,
                callUUID: res.callUUID,
                phone: res.handle,
            }
            callStore.callKeepUUID = res.callUUID;
        }
    }

    //incomingcall
    const onDidLoadWithEvents = async (res) => {
        console.log('onDidLoadWithEvents 11112222', res)
        let incomingData = res.find(x => x.name === "RNCallKeepDidDisplayIncomingCall")
        console.log('incomingData', incomingData)
        if (incomingData) {
            callStore.incomingInfo = {
                name: incomingData.data.handle,
                callUUID: incomingData.data.callUUID,
                phone: incomingData.data.handle,
            }
        }
        let answerCallDataAction = res.find(x => x.name === "RNCallKeepPerformAnswerCallAction")
        if (answerCallDataAction) {
            callStore.status = CALL_STATUS.INCOMING_CONNECTING;
            callStore.callKeepUUID = answerCallDataAction.data.callUUID;
            callStore.incomingInfo = {
                name: answerCallDataAction.data.handle,
                callUUID: answerCallDataAction.data.callUUID,
                phone: answerCallDataAction.data.handle,
            }
            onAnswer();
        }

        let endcallDataAction = res.find(x => x.name === "RNCallKeepPerformEndCallAction")
        if (endcallDataAction) {

            callStore.callKeepUUID = endcallDataAction.data.callUUID;
            // setTimeout(() => {
            onReject();
            // }, 5000)
        }


        // callStore.callKeepUUID = callUUID;
        console.log('onDidLoadWithEvents')
    }

    useEffect(() => {
        RNCallKeep.addEventListener('answerCall', answerCall);
        RNCallKeep.addEventListener('didReceiveStartCallAction', didReceiveStartCallAction);
        RNCallKeep.addEventListener('endCall', endCall);
        RNCallKeep.addEventListener('didDisplayIncomingCall', onDidDisplayIncomingCall);
        RNCallKeep.addEventListener('didLoadWithEvents', onDidLoadWithEvents)
        return () => {
            RNCallKeep.removeEventListener('answerCall');
            RNCallKeep.removeEventListener('didReceiveStartCallAction');
            RNCallKeep.removeEventListener('endCall');
            RNCallKeep.removeEventListener('didDisplayIncomingCall');
            RNCallKeep.removeEventListener('didLoadWithEvents')
        }
    }, []);

    //incomingcall
    useEffect(() => {
        // ===== Step 2: subscribe `notification` event =====
        // --- this.onVoipPushNotificationiReceived
        VoipPushNotification.addEventListener('notification', async (notification) => {
            // --- when receive remote voip push, register your VoIP client, show local notification ... etc
            console.log('notification111 11112222', notification)
            if (notification?.custom?.a?.status === '1') {
                await initStores();
                const { callStore } = useStores();
                if (!callStore.userAgent || !callStore.userAgent?.isConnected()) {
                    await callStore.initServer();
                    return;
                }
                if (callStore.userAgent?.isConnected() && (!callStore?.register || callStore?.register?.state !== "Registered")) {
                    await callStore.onConnect();
                    console.log('register11111')
                    return;

                }
            }
            if (notification?.custom?.a?.status === '0') {
                await initStores();
                const { callStore } = useStores();
                if (!callStore.userAgent || !callStore.userAgent?.isConnected()) {
                    await callStore.initServer();
                    BackgroundTimer.setTimeout(() => {
                        callStore.onUnRegister();
                    }, 3000);
                    return;
                }
                if (callStore.userAgent?.isConnected() && (!callStore?.register || callStore?.register?.state !== "Registered")) {
                    await callStore.onConnect();
                    BackgroundTimer.setTimeout(() => {
                        callStore.onUnRegister();
                    }, 3000);
                    console.log('register11111')
                    return;

                }
                BackgroundTimer.setTimeout(() => {
                    callStore.onUnRegister();
                }, 3000);
            }
            // this.doSomething();

            // --- optionally, if you `addCompletionHandler` from the native side, once you have done the js jobs to initiate a call, call `completion()`
            VoipPushNotification.onVoipNotificationCompleted(notification.uuid);
        });

        // ===== Step 3: subscribe `didLoadWithEvents` event =====
        VoipPushNotification.addEventListener('didLoadWithEvents', async (events) => {
            // --- this will fire when there are events occured before js bridge initialized
            // --- use this event to execute your event handler manually by event type
            console.log('didLoadWithEvents 11112222', events)
            if (!events || !Array.isArray(events) || events.length < 1) {
                return;
            }
            for (let voipPushEvent of events) {
                let { name, data } = voipPushEvent;
                if (name === "RNVoipPushRemoteNotificationsRegisteredEvent") {
                    await initStores();
                    const { callStore } = useStores();
                    if (!callStore.userAgent || !callStore.userAgent?.isConnected()) {
                        await callStore.initServer();
                        return;
                    }
                    if (callStore.userAgent?.isConnected() && (!callStore?.register || callStore?.register?.state !== "Registered")) {
                        await callStore.onConnect();
                        console.log('register11111')
                        return;

                    }
                } else if (name === "RNVoipPushRemoteNotificationReceivedEvent") {
                    await initStores();
                    const { callStore } = useStores();
                    if (!callStore.userAgent || !callStore.userAgent?.isConnected()) {
                        await callStore.initServer();
                        return;
                    }
                    if (callStore.userAgent?.isConnected() && (!callStore?.register || callStore?.register?.state !== "Registered")) {
                        await callStore.onConnect();
                        console.log('register11111')
                        return;

                    }
                }
            }
        });
        return () => {
            VoipPushNotification.removeEventListener('didLoadWithEvents');
            VoipPushNotification.removeEventListener('register');
            VoipPushNotification.removeEventListener('notification');
        }
    }, [])
    //incoming call
    useMemo(async () => {
        if (Platform.OS === "android") {
            tronLog('IncomingCall111');
            const payload = await IncomingCall.getExtrasFromHeadlessMode();
            tronLog('launchParameters', payload);
            if (payload) {
                // Start call action here. You probably want to navigate to some CallRoom screen with the payload.uuid.
            }
            DeviceEventEmitter.addListener("endCall", payload => {
                // End call action here
            });
            DeviceEventEmitter.addListener("answerCall", payload => {
                // Start call action here. You probably want to navigate to some CallRoom screen with the payload.uuid.
            });
        }
    }, []);

    useMemo(async () => {
        if (callStore.phone_default && appStateVisible === 'active') {
            if (!callStore.userAgent || !callStore.userAgent?.isConnected()) {
                await callStore.initServer();
                return;
            }
            if (callStore.userAgent?.isConnected() && (!callStore?.register || callStore?.register?.state !== "Registered")) {
                await callStore.onConnect();
                console.log('register11111')
                return;

            }
        }
        else {
            await callStore.onUnRegister();
            console.log('onUnRegister1111')
        }

    }, [callStore.phone_default, sessionStore?.tokenNotif, sessionStore?.voipToken, appStateVisible])

    useEffect(() => {
        const subscription = AppState.addEventListener("change", nextAppState => {
            if (
                appState.current.match(/inactive|background/) &&
                nextAppState === "active"
            ) {
            } else {
            }
            appState.current = nextAppState;
            setAppStateVisible(appState.current);
            console.log("AppState", appState.current);
        });

        return () => {
            subscription.remove();
        };
    }, []);

    const onCall = async (phone: string) => {
        callStore.onCall(phone)
    }

    const onHangup = async () => {
        callStore.hangup()
    }

    const onMute = () => {
        LayoutAnimation.easeInEaseOut()
        InCallManager.setMicrophoneMute(!callStore.mute)
        callStore.mute = !callStore.mute;
    }

    const onSpeaker = () => {
        LayoutAnimation.easeInEaseOut()
        InCallManager.setSpeakerphoneOn(!callStore.speaker)
        callStore.speaker = !callStore.speaker;
    }

    const onAnswer = () => {
        callStore.onAnswer();
    }

    const onReject = () => {
        callStore.onReject();
    }

    const onShowFull = () => {
        callStore.tinyUI = false;
    }

    useImperativeHandle(ref, () => ({
        onCall,
        onHangup,
        // initServer,
        onAnswer,
        onReject,
    }))

    if (callStore.tinyUI && callStore.outcomingCall) {
        return (
            <Animated.View
                style={[
                    styles.containerTiny,
                    {
                        transform: [
                            { translateX: 0 },
                            { translateY: callStore.pan.y },
                        ],
                    },
                ]}
                {...callStore.panResponder.panHandlers}
            >
                <TouchableOpacity
                    // activeOpacity={1}
                    onPress={onShowFull}>
                    <Stack shadow={5} style={{
                        flex: 1,
                        width: 120, height: 50,
                        backgroundColor: Colors.primary[1],
                        borderTopLeftRadius: 50,
                        borderBottomLeftRadius: 50,
                        justifyContent: 'center',
                        alignItems: 'center',
                        flexDirection: 'row',
                    }}>
                        <View style={{ marginLeft: 2, width: 46, height: 46, borderRadius: 23, backgroundColor: '#fff' }}>
                            <Image source={Images.logo} style={{ width: 46, height: 46, borderRadius: 23, resizeMode: 'cover' }} />
                        </View>
                        <Stack marginLeft={2} flex={1}>
                            <Text style={fontStyles.title} numberOfLines={1}>{callStore?.info?.firstname}</Text>
                            <Text style={fontStyles.subBlack}>{callStore.timerView}</Text>
                        </Stack>
                    </Stack>
                </TouchableOpacity>
            </Animated.View>
        );
    }
    return (<View>
        {callStore.outcomingCall &&
            <Stack w={'100%'} height={'100%'} backgroundColor="#fff">
                <KeyboardAwareScrollView bounces={false}
                    contentContainerStyle={{ flex: 1, }}
                >
                    <View style={{ flex: 1, alignItems: 'center', paddingTop: getStatusBarHeight() + 12 }}>

                        <TouchableOpacity
                            hitSlop={hitSlop}
                            disabled={callStore.status !== CALL_STATUS.CALLED}
                            onPress={() => { callStore.tinyUI = true }}
                            style={{
                                width: 28, height: 28, justifyContent: 'center', alignItems: 'center',
                                backgroundColor: Colors.background2[3],
                                borderRadius: 14,
                                position: 'absolute', top: getStatusBarHeight() + 12,
                                left: 12,
                                opacity: callStore.status === CALL_STATUS.CALLED ? 1 : 0.5,
                            }}
                        >
                            <Icon name='chevron-back' size={20} color={Colors.neutral[1]} />
                        </TouchableOpacity>

                        <Stack space={2} alignItems="center">
                            {callStore.customer ?
                                <Text style={fontStyles.titleLarge}>{callStore?.customer?.name}</Text>
                                :
                                <Text style={fontStyles.titleLarge}>{callStore?.contact?.firstname}</Text>
                            }
                            <Text style={fontStyles.title}>{callStore?.phone}</Text>
                            {callStore.status === CALL_STATUS.INVITE && <Text style={fontStyles.txtNormal}>Đang kết nối...</Text>}
                            {callStore.status !== CALL_STATUS.INVITE && callStore.status !== CALL_STATUS.BUSY &&
                                <Text style={fontStyles.txtNormal}>{(callStore.status === CALL_STATUS.CALLING) ? 'Đang gọi...' : callStore.timerView}</Text>
                            }
                            {callStore.status === CALL_STATUS.BUSY &&
                                <Text style={fontStyles.txtNormal}>Máy bận</Text>
                            }
                            {callStore.status === CALL_STATUS.END &&
                                <Text style={fontStyles.txtNormal}>Kết thúc</Text>
                            }
                        </Stack>
                        <Stack alignSelf={'flex-start'} marginTop={10} paddingX={3} style={{ width: '100%' }}>
                            <Stack space={2}>
                                <Text style={fontStyles.title}>Mục đích:</Text>
                                <Text style={fontStyles.txtNormal}>{callStore.dataCare?.purpose}</Text>
                            </Stack>
                            <Stack space={2}>
                                <Text style={fontStyles.title}>Nội dung trao đổi:</Text>
                                <TextArea autoCompleteType={null}
                                    onChangeText={(value) => callStore.note = value}
                                    onEndEditing={() => {
                                        Keyboard.dismiss();
                                    }}
                                    value={callStore.note}
                                />
                            </Stack>
                            {callStore.contact && callStore.level &&
                                <Stack marginX={-3}>
                                    <LevelContactContainer activeLevelId={callStore.contact?.level?.id} detail={callStore.contact!} />
                                </Stack>
                            }
                        </Stack>
                        {!keyboardStatus &&
                            <Stack flexDirection={'row'} flex={1} alignItems="center"
                                justifyContent={"space-between"} position={'absolute'} bottom={16}>
                                <Stack space={1.5} justifyContent={'center'} alignItems="center">
                                    <TouchableOpacity onPress={onSpeaker}
                                        disabled={!(callStore.status !== CALL_STATUS.INVITE && callStore.status !== CALL_STATUS.BUSY && callStore.status !== CALL_STATUS.END)}
                                        style={[styles.btn, { backgroundColor: callStore.speaker ? Colors.background.Orange : Colors.background.LightGray }]}>
                                        <Icon2 name={"volume-high"} size={24} color={callStore.speaker ? "#FFF" : Colors.text.Gray} />
                                    </TouchableOpacity>
                                    <Text style={fontStyles.sub}>Loa</Text>
                                </Stack>
                                <Stack space={1.5} justifyContent={'center'} alignItems="center">
                                    <TouchableOpacity
                                        disabled={!(callStore.status !== CALL_STATUS.INVITE && callStore.status !== CALL_STATUS.BUSY && callStore.status !== CALL_STATUS.END)}
                                        onPress={() => onHangup()} style={styles.btnEndOutcomingCall}>
                                        <IconBase name="end-call" size={24} color="#fff" />
                                    </TouchableOpacity>
                                    <Text style={fontStyles.sub}>Kết thúc</Text>
                                </Stack>
                                <Stack space={1.5} justifyContent={'center'} alignItems="center" >
                                    <TouchableOpacity onPress={onMute}
                                        disabled={!(callStore.status !== CALL_STATUS.INVITE && callStore.status !== CALL_STATUS.BUSY && callStore.status !== CALL_STATUS.END)}
                                        style={[styles.btn, { backgroundColor: callStore.mute ? Colors.background.Orange : Colors.background.LightGray }]}>
                                        <Icon2 name={"microphone-off"} size={24} color={callStore.mute ? "#FFF" : Colors.text.Gray} />
                                    </TouchableOpacity>
                                    <Text style={fontStyles.sub}>Mic</Text>
                                </Stack>
                            </Stack>
                        }

                    </View>
                </KeyboardAwareScrollView>
            </Stack>
        }

        {callStore.incomingCall &&
            <Stack w={'100%'} height={'100%'} backgroundColor="#fff">
                <View style={{ flex: 1, alignItems: 'center', marginTop: 100 }}>
                    {callStore?.incomingInfo?.phone !== '' &&
                        <Text>{callStore?.incomingInfo?.phone}</Text>
                    }
                    {(callStore.status === CALL_STATUS.CALLING) &&
                        <Text>Cuộc gọi đến...</Text>
                    }
                    {(callStore.status === CALL_STATUS.CALLED) &&
                        <Text>{callStore.timerView}</Text>
                    }
                    {(callStore.status === CALL_STATUS.INCOMING_CONNECTING) &&
                        <Text>Đang kết nối...</Text>
                    }
                    <>
                        {callStore.status === CALL_STATUS.CALLED &&
                            <View style={{ paddingHorizontal: 30, justifyContent: 'center', alignItems: 'center', flexDirection: "row", marginTop: 150 }}>
                                <TouchableOpacity onPress={onMute} style={[styles.btn, { backgroundColor: callStore.mute ? Colors.background.Orange : Colors.background.LightGray }]}>
                                    <Icon2 name={"microphone-off"} size={26} color={callStore.mute ? "#FFF" : Colors.text.Gray} />
                                </TouchableOpacity>
                                <TouchableOpacity onPress={onSpeaker} style={[styles.btn, { backgroundColor: callStore.speaker ? Colors.background.Orange : Colors.background.LightGray }]}>
                                    <Icon2 name={"volume-high"} size={26} color={callStore.speaker ? "#FFF" : Colors.text.Gray} />
                                </TouchableOpacity>
                            </View>
                        }
                        {callStore.status !== CALL_STATUS.CALLED && callStore.status !== CALL_STATUS.INCOMING_CONNECTING &&
                            <View style={styles.viewAction}>
                                <TouchableOpacity
                                    onPress={() => onAnswer()} style={styles.btnAccept}>
                                    <Icon name="call" size={30} color="#fff" />
                                </TouchableOpacity>
                                <TouchableOpacity
                                    onPress={() => onReject()} style={styles.btnReject}>
                                    <Icon name="call" size={30} color="#fff" />
                                </TouchableOpacity>
                            </View>
                        }

                        {callStore.status === CALL_STATUS.CALLED &&
                            <TouchableOpacity
                                onPress={() => onHangup()} style={styles.btnEndCall}>
                                <Icon name="call" size={30} color="#fff" />
                            </TouchableOpacity>
                        }
                    </>
                </View>
            </Stack>
        }
    </View>)
})

export const CallContainer = observer(Call);

export async function handleRemoteMessage(remoteMessage, isHeadless) {

    console.log('remoteMessage', remoteMessage)
    if (remoteMessage?.data?.status === '1') {
        await initStores();
        const { callStore } = useStores();
        await callStore.initServer();
        IncomingCall.display(
            remoteMessage?.data?.uuid, // Call UUID v4
            remoteMessage?.data?.from, // Username
            null, // Avatar URL
            'Cuộc gọi đến...', // Info text
            50000 // Timeout for end call after 20s
        );
        DeviceEventEmitter.addListener('endCall', payload => {
            callStore.onUnRegister();
            callStore.onReject();

            console.log('endCall', payload);
        });
        DeviceEventEmitter.addListener('answerCall', payload => {
            // Start call action here
            callStore.onAnswer();
            console.log('answerCall', payload);
            if (payload.isHeadless) {
                IncomingCall.openAppFromHeadlessMode(payload.uuid);
            } else {
                IncomingCall.backToForeground();
            }
        });
        // }
        // Could also persist data here for later uses
    } else if (remoteMessage?.data?.status === '0') {
        console.log('dismiss goes here');
        IncomingCall.dismiss();
    }
}


const styles = StyleSheet.create({
    btn: {
        width: 60, height: 60, borderRadius: 30,
        justifyContent: 'center',
        alignItems: 'center',
        backgroundColor: Colors.background.LightGray,
        marginHorizontal: 16,
    },
    btnAccept: {
        alignSelf: 'center',
        width: 80, height: 80, borderRadius: 40,
        justifyContent: 'center',
        alignItems: 'center',
        backgroundColor: Colors.background.Green,
    },
    btnReject: {
        alignSelf: 'center',
        width: 80, height: 80, borderRadius: 40,
        justifyContent: 'center',
        alignItems: 'center',
        backgroundColor: Colors.background.Red,
    },
    btnEndCall: {
        alignSelf: 'center',
        width: 80, height: 80, borderRadius: 40,
        justifyContent: 'center',
        alignItems: 'center',
        backgroundColor: Colors.background.Red,
        position: 'absolute',
        bottom: 100
    },
    viewAction: {
        position: 'absolute',
        bottom: 100,
        justifyContent: 'space-between',
        flexDirection: 'row',
        paddingHorizontal: 60,
        alignItems: 'center',
        width: '100%'
    },
    containerTiny: {

        position: 'absolute',
        top: 100,
        right: 0,
    },

    btnEndOutcomingCall: {
        alignSelf: 'center',
        width: 56, height: 56, borderRadius: 28,
        justifyContent: 'center',
        alignItems: 'center',
        backgroundColor: Colors.background.Red,
        marginHorizontal: 40
    },
})