
import { makeObservable, observable } from 'mobx';
import { observer } from "mobx-react";
import React, { useContext, useEffect, useState } from "react";
import { Message, useMessagePin } from 'react-vrm-ws-connector';
import { OMEETConversationModel } from '../../../models';
export class DataChatPrivate {
    @observable showInfo: boolean = false;
    @observable isActiveOrder: boolean = false;
    @observable page: number = 1;
    @observable pageSize: number = 15;
    @observable isExpanseInfo: boolean = false;
    @observable list?: any = [];
    @observable detailConversation?: any = undefined;
    @observable dataMessages?: any = [];
    @observable conversationFromOres: OMEETConversationModel[] = [];
    @observable messageReply?: Message = undefined;
    @observable isAddConversation: boolean = false;
    @observable scollToId?: string = undefined;
    @observable refreshConversation: number = 0;

    @observable messagesPin?: Message[] = undefined;

    constructor() {
        makeObservable(this)
    }
}

export class FilterChatPrivateType {
    constructor() {
        makeObservable(this)
    }
}

export class ChatPrivateContextType {
    data?: DataChatPrivate;
    fetchMessagePin!: () => void;
}

export const ChatPrivateContext = React.createContext<ChatPrivateContextType>({
    data: undefined,
    fetchMessagePin: () => { }
})

export function useChatPrivateContext(): ChatPrivateContextType {
    return useContext(ChatPrivateContext)
}

interface IProviderProps {
    children: React.ReactNode;
}

export const ChatPrivateProvider = observer(({ children }: IProviderProps) => {
    const context = useProviderChatContext();
    return (
        <ChatPrivateContext.Provider value={{ ...context }}>
            {children}
        </ChatPrivateContext.Provider>
    )
})

function useProviderChatContext(): ChatPrivateContextType {
    const [data, setData] = useState<DataChatPrivate>(new DataChatPrivate())
    const { getMessagePin } = useMessagePin();
    const fetchMessagePin = () => {
        getMessagePin().then((res) => {
            data.messagesPin = res;
        }).catch((e) => {
            console.log('error getMessagePin', e);
        })
    }

    useEffect(() => {
        // getUser();
        // getConversation();
    }, [])

    return {
        data,
        fetchMessagePin
    }
}