
import { makeObservable, observable } from 'mobx';
import { observer } from "mobx-react";
import React, { useContext, useEffect, useState } from "react";

export class DataChatPrivateDetail {
    @observable page: number = 1;
    @observable pageSize: number = 15;
    @observable messages?: any = [];


    constructor() {
        makeObservable(this)
    }
}

export class FilterChatPrivateDetailType {
    constructor() {
        makeObservable(this)
    }
}

export class ChatPrivateDetailContextType {
    data?: DataChatPrivateDetail;
}

export const ChatPrivateDetailContext = React.createContext<ChatPrivateDetailContextType>({
    data: undefined,
})

export function useChatPrivateDetailContext(): ChatPrivateDetailContextType {
    return useContext(ChatPrivateDetailContext)
}

interface IProviderProps {
    children: React.ReactNode;
}

export const ChatPrivateDetailProvider = observer(({ children }: IProviderProps) => {
    const context = useProviderChatContext();
    return (
        <ChatPrivateDetailContext.Provider value={{ ...context }}>
            {children}
        </ChatPrivateDetailContext.Provider>
    )
})

function useProviderChatContext(): ChatPrivateDetailContextType {
    const [data, setData] = useState<DataChatPrivateDetail>(new DataChatPrivateDetail())

    const getMessages = () => {

    }

    useEffect(() => {
        getMessages();
    }, [])

    return {
        data
    }
}