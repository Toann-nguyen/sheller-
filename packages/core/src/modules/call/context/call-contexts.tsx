import { makeObservable, observable, runInAction } from "mobx";
import { observer } from "mobx-react";
import React, { useContext, useEffect, useRef, useState } from "react";
import { SimpleUser, SimpleUserDelegate, SimpleUserOptions } from "sip.js/lib/platform/web";
import { v4 } from "uuid";
import { VOIP_ENDPOINT } from "../../../based/configs/config-voip";
import { callSocketService } from "../../../based/services";
import { ContactModel, CustomerModel, ResponseUseCase } from "../../../models";
import { ICallAccount } from "../../../stores";

export enum CallStatus {
    INITIAL = "initial",
    CREATED = "created",
    RINGRING = "ringing",
    REJECTING = "rejecting",
    CANCELING = "canceling",
    ACCEPTED = "accepted",
    TERMINATED = 'terminated',
}

export class CallActionState {
    @observable timer?: string = undefined;
    @observable callId?: string = "";
    @observable statusCall?: CallStatus = undefined;
    @observable isMute?: boolean = false;
    @observable toPhone?: string = undefined;
    @observable phoneActive?: ICallAccount = undefined;
    @observable audioElement?: HTMLAudioElement = undefined;
    @observable videoElement?: HTMLAudioElement = undefined;
    @observable toContact?: ContactModel | CustomerModel = undefined;
    @observable listenerActiveTab?: any = undefined
    @observable answer_time: number = 0;
    @observable localMediaStream?: MediaStream = undefined;
    @observable isConnected?: boolean = undefined;
    constructor() {
        makeObservable(this);
    }
}

interface IProps {
    children: React.ReactNode;
}

export const CallProvider = observer(({ children }: IProps) => {
    const [actionState] = useState<CallActionState>(new CallActionState())

    let simpleUser = useRef<SimpleUser | undefined>();
    const value = useCallContext()
    let totalSeconds = 0;
    let timerVar: any = undefined;
    let timerPing: any = undefined;

    useEffect(() => {
        actionState.localMediaStream = simpleUser.current?.localMediaStream;
    }, [simpleUser.current?.localMediaStream])

    const setListenerActiveTab = (listen) => {
        actionState.listenerActiveTab = listen
    }

    const setPhoneActive = (value?: ICallAccount) => {
        runInAction(() => {
            actionState.phoneActive = value;
        })
    }
    const setAudioElement = (value?: HTMLAudioElement) => {
        runInAction(() => {
            actionState.audioElement = value;
        })
    }

    const onCloseServer = async () => {
        if (simpleUser.current) {
            await simpleUser.current.unregister();
            await simpleUser.current.disconnect();
            simpleUser.current = undefined;
        }
    }

    const initServer = async (phone: ICallAccount) => {
        let server = VOIP_ENDPOINT;
        const aor = `sip:${phone?.username}@${phone?.domain}`;
        const options: SimpleUserOptions = {
            aor,
            delegate: delegate,
            userAgentOptions: {
                authorizationPassword: phone?.password,
                logBuiltinEnabled: true,
                logConfiguration: true,
            },
            media: {
                remote: {
                    audio: actionState.audioElement
                }
            }
        };
        simpleUser.current = new SimpleUser(server, options);
        await simpleUser.current.connect();
        await simpleUser.current.register();
        clearInterval(timerPing);
        timerPing = setInterval(() => {
            simpleUser.current?.message(aor, "ping")
        }, 40000)
    }

    // useMemo(async () => {
    //     if (actionState.phoneActive) {
    //         await onCloseServer();
    //         initServer(actionState.phoneActive)
    //     }
    // }, [actionState.phoneActive])


    const countTimer = () => {
        runInAction(() => {
            totalSeconds++;
            let newTotal = totalSeconds;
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
                actionState.timer = hour + ":" + minute + ":" + seconds;
            } else {
                actionState.timer = minute + ":" + seconds
            }
        })
    }

    const makeCall = async (toPhone: string, toContact?: ContactModel | CustomerModel): Promise<ResponseUseCase<any>> => {
        let uc: ResponseUseCase<any> = {
            status: true,
        }
        await onCloseServer();
        if (!actionState.phoneActive) return { status: false, message: "phone_not_active" };
        await initServer(actionState.phoneActive)

        actionState.callId = v4().toString().replace(/-/g, '');
        if (actionState.statusCall) {
            uc.status = false;
            uc.message = "duplicate_call"
            return uc;
        }
        actionState.answer_time = 0;
        actionState.toContact = toContact;
        actionState.statusCall = CallStatus.INITIAL;
        actionState.toPhone = toPhone;

        let domain = `${actionState.phoneActive?.domain}`
        simpleUser.current?.call(`sip:${toPhone}@${domain}`,
            {
                extraHeaders: [
                    `callorder:1`,
                    `id:${actionState.callId}`
                ]
            });
        return uc;
    }

    const hangup = async () => {
        // console.log('simpleUser', simpleUser.current)
        simpleUser.current?.hangup();

        await onCloseServer();
        clearCall();
    }

    const onToggleMicrophone = () => {
        // console.log('simpleUser', simpleUser.current?.isMuted())
        actionState.isMute = simpleUser.current?.isMuted();
        if (actionState.isMute) {
            simpleUser.current?.unmute()
            actionState.isMute = false;
        }
        else {
            simpleUser.current?.mute()
            actionState.isMute = true;
        }
    }

    const onHold = () => {
        simpleUser.current?.hold();
    }


    const clearCall = () => {
        // console.log('clearCall1111111')

        clearInterval(timerVar)
        // runInAction(() => {
        actionState.answer_time = totalSeconds;
        setTimeout(() => {
            totalSeconds = 0;
            actionState.timer = undefined;
            callSocketService.disconnect();
            actionState.toContact = undefined;
            actionState.statusCall = undefined
        }, 5000)
        // })
    }

    const delegate: SimpleUserDelegate = {
        onCallCreated: (): void => {
            // console.log(`Call created`);
        },
        onCallAnswered: (): void => {
            // console.log(`Call answered`, actionState.callId);
            runInAction(() => {
                // setTimeout(() => {
                callSocketService.connect(actionState.callId!, actionState.phoneActive?.username!, actionState.phoneActive?.domain!, onCallStateChange, onCallSipMessage);
                actionState.statusCall = CallStatus.CREATED;
                // }, 1500)
            })
        },
        onCallHangup: (): void => {
            // console.log(`Call hangup`);
            if (actionState.statusCall === CallStatus.REJECTING) {

            } else {
                actionState.statusCall = CallStatus.TERMINATED;
            }
            onCloseServer();
            runInAction(() => {
                clearCall()
            })
            
        },
        onCallHold: (held: boolean): void => {
            console.log(`Call hold ${held}`);
        },
        onServerConnect: () => {
            // console.log('onServerConnect111')
            actionState.isConnected = true;
        },
        onServerDisconnect: () => {
            // console.log('onServerDisconnect1111')
            actionState.isConnected = false;
        }
    };

    const onCallStateChange = (data) => {
        // console.log("on call state change ", data)
        switch (data.state) {
            case 'initial':
                // actionState.statusCall = CallStatus.RINGRING;
                break;
            case 'ringing':
                console.log('ringing11111')
                // runInAction(() => {
                //     actionState.statusCall = CallStatus.RINGRING;
                // })
                break
            case 'rejecting':
                runInAction(() => {
                    actionState.statusCall = CallStatus.REJECTING;
                })
                break
            case 'canceling':
                break
            case 'accepted':
                clearInterval(timerVar)
                timerVar = setInterval(countTimer, 1000);
                runInAction(() => {
                    actionState.statusCall = CallStatus.ACCEPTED;
                })
                break
            case 'holding':
                break
            case 'transfering':
                break
            case 'terminating':
                break
            case 'terminated':
                break
            default:
                break
        }
    }

    const onCallSipMessage = (data) => {
        runInAction(() => {
            actionState.statusCall = CallStatus.RINGRING;
        })
        console.log(`code111122: ${data.code}, payload: ${data.payload}`)
    }

    return <CallContext.Provider
        value={{
            ...value, initServer,
            phoneActive: actionState.phoneActive,
            callId: actionState.callId,
            setPhoneActive,
            makeCall,
            setAudioElement,
            timer: actionState.timer,
            hangup,
            statusCall: actionState.statusCall,
            onToggleMicrophone,
            isMute: actionState.isMute,
            toPhone: actionState.toPhone,
            toContact: actionState.toContact,
            listenerActiveTab: actionState.listenerActiveTab,
            setListenerActiveTab,
            actionState: actionState,
        }}>
        {children}
    </CallContext.Provider>
})

export const CallContext = React.createContext<CallContextType>({
    phoneActive: undefined,
    callId: undefined,
    timer: undefined,
    toPhone: undefined,
    setPhoneActive: (value?: ICallAccount) => { },
    initServer: (value: ICallAccount, audioElement) => { },
    makeCall: (value: string, toContact?: ContactModel | CustomerModel) => new Promise<ResponseUseCase<any>>((resolve, reject) => {

    }),
    setAudioElement: (value) => { },
    hangup: () => { },
    statusCall: undefined,
    onToggleMicrophone: () => { },
    isMute: false,
    toContact: undefined,
    listenerActiveTab: undefined,
    setListenerActiveTab: () => { },
    actionState: undefined,
    onHold: () => { },
})

export type CallContextType = {
    phoneActive?: ICallAccount;
    callId?: string;
    timer?: string;
    toPhone?: string;
    setPhoneActive: (value?: ICallAccount) => void;
    setAudioElement: (audioElement?: HTMLAudioElement) => void;
    initServer: (value: ICallAccount, audioElement: any) => void;
    makeCall: (value: string, toContact?: ContactModel | CustomerModel) => Promise<ResponseUseCase<any>>;
    hangup: () => void;
    statusCall?: CallStatus;
    onToggleMicrophone: () => void;
    onHold: () => void;
    isMute?: boolean;
    toContact?: ContactModel | CustomerModel | any;
    listenerActiveTab?: any;
    setListenerActiveTab: (listen: (activeKey) => void) => void;
    actionState?: CallActionState;
}

export function useCallContext(): CallContextType {
    return useContext(CallContext)
}