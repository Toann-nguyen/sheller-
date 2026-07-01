import { ChatLoginParam } from 'core-model';
import { EventResponseLoginType, sChatSocketService } from 'core-service';
import { makeObservable, observable } from 'mobx';
import { observer } from "mobx-react";
import React, { useContext, useEffect, useMemo, useState } from "react";

export class DataChatLogin {
    @observable isLoading: boolean = false;
    @observable img?: string = undefined;
    @observable username?: string = undefined;
    @observable error?: string = undefined;
    @observable isTwoFactor: boolean = false;

    constructor() {
        makeObservable(this)
    }
}

export class FilterChatLoginType {
    constructor() {
        makeObservable(this)
    }
}

export class ChatLoginContextType {
    data?: DataChatLogin;
    login!: (param: ChatLoginParam) => void;
    confirmTwoFactor!: (username: string, code: string) => void;
}

export const ChatLoginContext = React.createContext<ChatLoginContextType>({
    data: undefined,
    login: () => { },
    confirmTwoFactor: () => { }
})

export function useChatLoginContext(): ChatLoginContextType {
    return useContext(ChatLoginContext)
}

interface IProviderProps {
    children: React.ReactNode;
    type: "zalo" | "facebook"
}

export const ChatLoginContextProvider = observer(({ children, type }: IProviderProps) => {
    const context = useProviderChatLoginContext(type);
    return (
        <ChatLoginContext.Provider value={{ ...context }}>
            {children}
        </ChatLoginContext.Provider>
    )
})

function useProviderChatLoginContext(type): ChatLoginContextType {
    const [data, setData] = useState<DataChatLogin>(new DataChatLogin())

    const login = async (param: ChatLoginParam) => {
        console.log("send login");
        data.isLoading = true;
        data.error = undefined;
        await sChatSocketService.login(param);
    }

    const confirmTwoFactor = async (username: string, code: string) => {
        data.isLoading = true;
        data.error = undefined;
        let param = {
            username,
            code,
        }

        let res = await sChatSocketService.confirmTwoFactor(param);
        if (res.status != undefined) {
            data.isLoading = false;
            data.isTwoFactor = true;
        }
    }

    useMemo(() => {
        if (type === "zalo") {
            let param: ChatLoginParam = {
                type: "zalo"
            }
            login(param)
        }
    }, [type])

    const listenEventLogin = (res) => {
        console.log("listenEventLogin", res)

        data.isLoading = false;
        if (res.message === EventResponseLoginType.LoginQRCode || res.message === EventResponseLoginType.LoginDuplicateRequest) {
            if (res?.data.img) {
                data.img = res.data.img;
            }
        }
        if (res.message === EventResponseLoginType.LoginTwoFactor) {
            data.isTwoFactor = true;
        }
        if (res.message === EventResponseLoginType.LoginCancelProcess) {
            data.isTwoFactor = false;
            data.error = "confirm_code_error_please_try_login";
        }

        if (res.message == EventResponseLoginType.LoginSuccess) {
            data.username = res.data.username;
            window.eventEmiter.emit("refreshAccount");
        }
    }

    const listenEventTwoFactor = (res) => {
        data.isLoading = false;
        if (res.message === EventResponseLoginType.LoginTwoFactor) {
            data.isTwoFactor = true;
        }
    }

    useEffect(() => {
        window.eventEmiter.on('updateStatusLogin', listenEventLogin)
        return () => {
            window.eventEmiter.off('updateStatusLogin', listenEventLogin)
        }
    }, [])

    useEffect(() => {
        window.eventEmiter.on('checkTwoFactor', listenEventTwoFactor)
        return () => {
            window.eventEmiter.off('checkTwoFactor', listenEventTwoFactor)
        }
    }, [])

    return {
        data,
        login,
        confirmTwoFactor,
    }
}