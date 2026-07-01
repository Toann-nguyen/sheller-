import AsyncStorage from "@react-native-async-storage/async-storage";
import { tronLog } from "app-common";
import { CALL_STATUS } from "core-assets";
import { ContactModel, CustomerModel } from "core-model";
import { ICare } from "core-server";
import { callSocketService } from "core-service";
import { ICallAccount, useCoreStores } from "core-store";
import { makeAutoObservable, observable } from "mobx";
import { clearPersistedStore, getPersistedStore, makePersistable } from "mobx-persist-store";
import { Animated, DeviceEventEmitter, PanResponder, Platform } from "react-native";
import BackgroundTimer from 'react-native-background-timer';
import RNCallKeep from "react-native-callkeep";
import InCallManager from 'react-native-incall-manager';
import { Invitation, Inviter, Registerer, SessionState, UserAgent, UserAgentOptions } from "sip.js";
import { SessionDescriptionHandler } from "sip.js/lib/platform/react";
import { TransportOptions } from "sip.js/lib/platform/web";
import { v4 } from "uuid";

interface CallModel {

}
export class CallStore {
    //detail contact call
    @observable isOpenDetail: boolean = false;
    @observable contact?: ContactModel;
    @observable customer?: CustomerModel;
    @observable level?: any;
    @observable dataCare?: ICare;
    @observable note?: string;
    //

    //ui call 
    @observable tinyUI?: boolean = false;
    @observable pan: any = new Animated.ValueXY();
    @observable panResponder = PanResponder.create({
        onMoveShouldSetPanResponder: () => true,
        onPanResponderGrant: () => {
            this.pan.setOffset({
                x: this.pan.x._value,
                y: this.pan.y._value,
            });
        },
        onPanResponderMove: Animated.event([
            null,
            { dx: this.pan.x, dy: this.pan.y },
        ]),
        onPanResponderRelease: () => {
            this.pan.flattenOffset();
        },
    });

    // data of call
    @observable userAgent?: UserAgent;
    @observable register?: Registerer;
    @observable invitation?: Invitation;
    @observable inviter?: Inviter;
    @observable incomingInfo = {
        callUUID: '',
        name: '',
        phone: '',
    }

    @observable callKeepUUID?: string;

    @observable phone_default?: ICallAccount;

    //trong trường hợp chọn số để gọi đi
    @observable phone_selection?: ICallAccount;

    @observable incomingCall = false;
    @observable outcomingCall = false;

    @observable callSession?: CallModel;
    timerVar: any;
    @observable phone?: string;
    @observable totalSeconds: number = 0;
    @observable timerView: any;
    @observable status?: CALL_STATUS;
    @observable callId?: string;
    @observable mute?: boolean = false;
    @observable speaker?: boolean = false;
    @observable info: any;
    constructor() {
        makeAutoObservable(this, {}, { autoBind: true });
        makePersistable(this, {
            name: 'CallStore',
            properties: ['phone_default'],
            storage: AsyncStorage,
            expireIn: 63115200000,
            // removeOnExpiration: true,
            // stringify: false,
            // debugMode: true,
        });
    }

    get username() {
        let strUsername = this.phone_default?.username;
        if (this.phone_selection) {
            strUsername = this.phone_selection.username
        }
        return strUsername;
    }

    get domain() {
        let strDomain = this.phone_default?.domain || "";
        if (this.phone_selection) {
            strDomain = this.phone_selection.domain || "";
        }
        return strDomain;
    }

    get port() {
        let portStr = this.phone_default?.port;
        if (this.phone_selection) {
            portStr = this.phone_selection.port || "";
        }
        return portStr;
    }

    get password() {
        let strPassword = this.phone_default?.password;
        if (this.phone_selection) {
            strPassword = this.phone_selection.password || "";
        }
        return strPassword;
    }

    initServer = async () => {
        if (this.userAgent && this.register) return;
        const server = `ws://${this.domain}:${this.port}`;
        const uri = UserAgent.makeURI(`sip:${this.username}@${this.domain}`);
        const transportOptions: TransportOptions = {
            server: server,
            traceSip: false,
        };
        const userAgentOptions: UserAgentOptions = {
            authorizationUsername: this.username,
            authorizationPassword: this.password,
            transportOptions,
            uri,
            delegate: {
                onConnect: this.onConnect,
                onInvite: this.onInviteInComingCall
            },
            // sipExtension100rel: SIPExtension.Required,
            sessionDescriptionHandlerFactory: (session, option) => {
                session.delegate = {
                    onMessage: this.onMessageCall,
                    onInvite: this.onInviteCall,
                    onBye: this.onByeCall,
                    onNotify: this.onNotifyCall,
                    onRefer: this.onReferCall,
                    onInfo: this.onInfo
                };

                const se = SessionDescriptionHandler.defaultFactory(session, option);
                return se;
            },
        };

        this.userAgent = new UserAgent(userAgentOptions);
        await this.userAgent.start()
    }

    onDisconnected = async () => {
        this.register?.unregister();
        await this.userAgent?.stop();
        this.register = undefined;
        this.userAgent = undefined;
    }

    onConnect = async () => {
        const { sessionStore } = useCoreStores();
        let token = Platform.OS === 'ios' ? sessionStore.voipToken : sessionStore.tokenNotif;
        this.register = new Registerer(this.userAgent!,
            {
                extraHeaders: [
                    `voip_token:${token}`,
                    `platform:${Platform.OS}`,
                    // 'voip_token_type:1'
                ]
            }
        );
        if (this.register.state !== 'Registered')
            this.register.register()

    }

    async onUnRegister() {
        if (this.userAgent && this.userAgent.isConnected() && this.register?.state === 'Registered') {
            const { sessionStore } = useCoreStores();
            let token = Platform.OS === 'ios' ? sessionStore.voipToken : sessionStore.tokenNotif;
            await this.register?.unregister({
                requestOptions: {
                    extraHeaders: [`voip_token:${token}`, `platform:${Platform.OS}`]
                }
            })
            this.register = undefined;
        }
    }

    onInviteCall = (invitation) => {
        // tronLog('_onInviteCall', invitation)
    }

    //gọi đến
    onInviteInComingCall = (invitation: Invitation) => {
        tronLog('onInviteInComingCall')
        InCallManager.startRingtone('_BUNDLE_');
        // Vibration.vibrate([0, 500, 200, 500], true);
        tronLog('invitation', invitation)
        this.setCallId(invitation.request.callId)
        // callSocketService.connect(invitation.request.callId, this.phone_default!.name, this.domain, this.onCallStateChange, this.onCallSipMessage);
        if (!this.callKeepUUID)
            this.onInit();
        this.incomingCall = true;
        // Handle incoming session state changes.
        invitation.stateChange.addListener((newState: SessionState) => {
            tronLog('incomingSession111', newState)
            switch (newState) {
                case SessionState.Establishing:
                    break;
                case SessionState.Established:
                    this.status = CALL_STATUS.INCOMING_CONNECTING;
                    BackgroundTimer.setTimeout(() => {
                        this.onMakeCall()
                    }, 3000);
                    // Session has been established.
                    break;
                case SessionState.Terminated:
                    // Vibration.cancel();
                    this.incomingCall = false;
                    this.onByeCall()
                    // Session has terminated.
                    break;
                default:
                    break;
            }
        });
        this.invitation = invitation;
    }

    onCallStateChange = (data) => {
        tronLog("on call state change ", data)
        switch (data.state) {
            case 'initial':
                break
            case 'ringing':
                tronLog('Establishing')
                break
            case 'rejecting':
                tronLog('rejecting111')
                this.status = CALL_STATUS.BUSY;
                break
            case 'canceling':
                break
            case 'accepted':
                tronLog('acceptedaaaaaaa')
                tronLog("on 2 phone is connected")

                this.onMakeCall()
                break
            case 'holding':
                break
            case 'transfering':
                break
            case 'terminating':
                break
            case 'terminated':
                tronLog("is destroyed")
                break
            default:
                break
        }
    }

    onCallSipMessage = (data) => {
        tronLog(`code: ${data.code}, payload: ${data.payload}`)
    }

    onCall = async (phone: string) => {
        InCallManager.start({ media: 'audio' });

        this.outcomingCall = true;
        const target = UserAgent.makeURI(`sip:${phone}@${this.domain}:${this.port}`);

        let _inviter = new Inviter(this.userAgent!, target!, {
            delegate: {
                onMessage: this.onMessageCall,
                onInvite: this.onInviteCall,
                onBye: this.onByeCall,
                onNotify: this.onNotifyCall,
                onRefer: this.onReferCall,
                onInfo: this.onInfo
            },
            extraHeaders: [
                `callorder:1`,
                `id:${this.callId}`
            ]
        });

        _inviter.stateChange.addListener((state: SessionState) => {
            tronLog(`Session state changed to ${state}`);
            switch (state) {
                case SessionState.Initial:
                    break;
                case SessionState.Establishing:
                    setTimeout(() => {
                        this.status = CALL_STATUS.CALLING;
                        callSocketService.connect(this.callId!, this.username!, this.domain, this.onCallStateChange, this.onCallSipMessage);
                    }, 1500)

                    break;
                case SessionState.Established:
                    break;
                case SessionState.Terminating:
                    tronLog('Terminating')
                    break;
                // fall through
                case SessionState.Terminated:
                    tronLog('Terminated')
                    this.onByeCall()
                    break;
                default:
                    throw new Error("Unknown session state.");
            }
        })
        await _inviter.invite()
        this.inviter = _inviter
    }

    onMessageCall = (message) => {
        tronLog('onMessage1111', message)
    }

    onNotifyCall = () => {
        tronLog('onNotify')
    }

    onReferCall = () => {
        tronLog('onReferCall')
    }

    onInfo = () => {
        tronLog('onInfo')
    }

    onByeCall = () => {
        this.onStop()
        if (Platform.OS === 'ios' && this.callKeepUUID) {
            RNCallKeep.endCall(this.callKeepUUID)
        }
        InCallManager.stop({ busytone: '_DTMF_' });
        let timeOut = 2000;
        if (this.status === CALL_STATUS.BUSY) {
            timeOut = 3000;
        }
        setTimeout(() => {
            callSocketService.disconnect();
            this.outcomingCall = false;
            //bật lại popup cập nhật trạng thái
            setTimeout(() => {
                this.isOpenDetail = true;
            }, 500)
        }, timeOut)
    }

    onAnswer = () => {
        if (this.status === CALL_STATUS.CALLED) return;
        this.status = CALL_STATUS.INCOMING_CONNECTING;
        InCallManager.stopRingtone();
        // Vibration.cancel();
        this.invitation?.accept()
        if (this.callKeepUUID) {
            RNCallKeep.answerIncomingCall(this.callKeepUUID)
        }
    }

    onReject = () => {
        InCallManager.stopRingtone();
        this.invitation?.reject()
    }

    onMakeCall = () => {
        this.onStart();
    }



    onInit() {
        this.status = CALL_STATUS.CALLING
    }

    async onINVITECall(info, phone) {
        await this.onDisconnected()
        await this.initServer();
        this.isOpenDetail = false;
        this.info = info
        this.status = CALL_STATUS.INVITE
        this.phone = phone;
        this.callId = v4().toString().replace(/-/g, '')

    }

    hangup() {
        if (this.outcomingCall) {
            if (this.status !== CALL_STATUS.CALLING && this.status !== CALL_STATUS.CALLED) {
                this.inviter?.cancel().then().catch(e => console.error(e))
            } else
                this.inviter?.bye().then().catch(e => console.error(e))
        }
        else
            this.invitation?.bye().then().catch(e => console.error(e))
    }

    async onStart() {
        this.status = CALL_STATUS.CALLED;
        this.totalSeconds = 0;
        // await clearInterval(this.timerVar)
        BackgroundTimer.runBackgroundTimer(() => {
            this.countTimer()
        }, 1000);
        // this.timerVar = setInterval(this.countTimer, 1000);
    }
    async onStop() {
        DeviceEventEmitter.emit('endCall')
        this.clear()
        BackgroundTimer.stopBackgroundTimer();
        await this.onDisconnected();
        await this.initServer();

    }

    countTimer() {
        this.totalSeconds++;
        let newTotal = JSON.parse(JSON.stringify(this.totalSeconds));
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
            this.timerView = hour + ":" + minute + ":" + seconds;
        } else {
            this.timerView = minute + ":" + seconds;
        }
    }

    async getPersistedData() {
        try {
            const data = await getPersistedStore(this);
            this.phone_default = data?.phone_default;
            return data;
        } catch (e) {
            return null;
        }
        // alert(JSON.stringify(data));
    }

    async clearPersistedData() {
        try {
            clearPersistedStore(this);
        } catch (e) {

        }
        // alert(JSON.stringify(data));
    }

    setCallId(value) {
        this.callId = value;
    }

    openDetailCustomer(customer?: CustomerModel, phone?: string) {
        this.customer = customer;
        this.isOpenDetail = true;
        this.phone = phone;
    }

    openDetail(contact?: ContactModel, level?: any, phone?: string) {
        this.contact = contact;
        this.level = level;
        this.isOpenDetail = true;
        this.phone = phone;
    }

    closeDetail() {
        this.contact = undefined;
        this.level = undefined;
        this.isOpenDetail = false;
        this.note = undefined;
        this.phone = undefined;
        this.customer = undefined;
    }

    clear() {
        this.mute = false;
        this.speaker = false;
        this.status = CALL_STATUS.END
        this.timerView = "";
        this.info = undefined;
        this.callKeepUUID = undefined;
        this.phone_selection = undefined
    }
}