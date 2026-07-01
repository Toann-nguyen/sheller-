import { PostModel } from 'core-model';
import { makeObservable, observable } from 'mobx';
import { observer } from "mobx-react";
import React, { useContext, useState } from "react";

export class DataManagerCommentPost {
    @observable showInfo: boolean = false;
    @observable page: number = 1;
    @observable pageSize: number = 15;
    @observable total?: number;
    @observable detailPost?: PostModel = undefined;
    @observable isExpanseInfo: boolean = false;

    constructor() {
        makeObservable(this)
    }
}

export class FilterManagerChatPostType {
    constructor() {
        makeObservable(this)
    }
}

export class ManagerCommentPostContextType {
    data?: DataManagerCommentPost;
}

export const ManagerCommentPostContext = React.createContext<ManagerCommentPostContextType>({
    data: undefined,
})

export function useManagerCommentPostContext(): ManagerCommentPostContextType {
    return useContext(ManagerCommentPostContext)
}

interface IProviderProps {
    children: React.ReactNode;
}

export const ManagerCommentPostContextProvider = observer(({ children }: IProviderProps) => {
    const context = useProviderManagerChatContext();
    return (
        <ManagerCommentPostContext.Provider value={{ ...context }}>
            {children}
        </ManagerCommentPostContext.Provider>
    )
})

function useProviderManagerChatContext(): ManagerCommentPostContextType {
    const [data, setData] = useState<DataManagerCommentPost>(new DataManagerCommentPost())

    return {
        data,
    }
}