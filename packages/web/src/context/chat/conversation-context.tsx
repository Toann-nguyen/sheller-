import { CHAT_STATE, ConversationModel, ConversationParamModel, MessageModel, TagModel } from 'core-model';
import { sChatSocketService } from 'core-service';
import { makeObservable, observable } from 'mobx';
import { observer } from "mobx-react";
import moment from 'moment';
import React, { useCallback, useContext, useEffect, useState } from "react";
import { useConversation } from 'src/database/conversation';

export class FilterConversationChatModel {
    @observable keyword: string = "";
    @observable tags: TagModel[] = [];
    @observable is_done?: boolean = undefined;
    @observable is_active?: boolean = undefined;
    @observable is_seen?: boolean = undefined;
    @observable is_spam?: boolean = undefined;
    @observable is_track?: boolean = undefined;
    @observable is_important?: boolean = undefined;
    @observable action?: "track" | "important" | "seen" | "done" | "spam" | "all" | "unread" = "all";
    @observable accounts_ids?: string[] = [];
    @observable isFilterSourceALL?: boolean = true;
    @observable time_msg_start?: number = undefined;
    @observable time_msg_end?: number = undefined;
    @observable is_link?: boolean = false;

    constructor() {
        makeObservable(this)
    }
}
export class DataConversationChat {
    @observable list: ConversationModel[] = [];
    @observable showInfo: boolean = false;
    @observable page: number = 1;
    @observable pageSize: number = 50;
    @observable total?: number;
    @observable detailConversation?: ConversationModel = undefined;
    @observable filter?: FilterConversationChatModel = new FilterConversationChatModel();
    @observable listDefault: ConversationModel[] = [];
    @observable isFullTag: boolean = true;
    @observable isLoading: boolean = false;
    @observable conversationIds: number[] = [];

    constructor() {
        makeObservable(this)
    }
}

export class FilterConversationType {
    constructor() {
        makeObservable(this)
    }
}

export class ConversationContextType {
    data?: DataConversationChat;
    onToggleFilter!: (action: "track" | "important" | "seen" | "done" | "spam" | "all" | "unread") => void;
    fetchMore!: () => void;
    hasMore!: () => boolean;
}

export const ConversationContext = React.createContext<ConversationContextType>({
    data: undefined,
    onToggleFilter: () => { },
    fetchMore: () => { },
    hasMore: () => false,
})

export function useConversationContext(): ConversationContextType {
    return useContext(ConversationContext)
}

interface IProviderProps {
    children: React.ReactNode;
}

export const ConversationContextProvider = observer(({ children }: IProviderProps) => {
    const context = useProviderConversationContext();
    return (
        <ConversationContext.Provider value={{ ...context }}>
            {children}
        </ConversationContext.Provider>
    )
})

function useProviderConversationContext(): ConversationContextType {
    const [data, setData] = useState<DataConversationChat>(new DataConversationChat())
    const { addConversation, getConversations, getConversationWithIds } = useConversation()

    const onToggleFilter = (action: "track" | "important" | "seen" | "done" | "spam" | "all" | "unread") => {

        if (action === "all") {
            data.filter = {
                keyword: data.filter?.keyword || "",
                tags: data.filter?.tags || [],
                is_track: undefined,
                is_important: undefined,
                is_seen: undefined,
                is_spam: undefined,
                is_done: undefined,
            }
        }
        if (action === "track") {
            data.filter = {
                keyword: data.filter?.keyword || "",
                tags: data.filter?.tags || [],
                is_track: true,
                is_important: undefined,
                is_seen: undefined,
                is_spam: undefined,
                is_done: undefined,
            }
        }
        if (action === "important") {
            data.filter = {
                keyword: data.filter?.keyword || "",
                tags: data.filter?.tags || [],
                is_track: undefined,
                is_important: true,
                is_seen: undefined,
                is_spam: undefined,
                is_done: undefined,
            }
        }
        if (action === "seen") {
            data.filter = {
                keyword: data.filter?.keyword || "",
                tags: data.filter?.tags || [],
                is_track: undefined,
                is_important: undefined,
                is_seen: true,
                is_spam: undefined,
                is_done: undefined,
            }
        }
        if (action === "spam") {
            data.filter = {
                keyword: data.filter?.keyword || "",
                tags: data.filter?.tags || [],
                is_track: undefined,
                is_important: undefined,
                is_seen: undefined,
                is_spam: true,
                is_done: undefined,
            }
        }
        if (action === "done") {
            data.filter = {
                keyword: data.filter?.keyword || "",
                tags: data.filter?.tags || [],
                is_track: undefined,
                is_important: undefined,
                is_seen: undefined,
                is_spam: undefined,
                is_done: true,
            }
        }
        if (action === "unread") {
            data.filter = {
                keyword: data.filter?.keyword || "",
                tags: data.filter?.tags || [],
                is_track: undefined,
                is_important: undefined,
                is_seen: false,
                is_spam: undefined,
                is_done: undefined,
            }
        }

        data.filter!.action = action;
    }

    const fetchData = async () => {
        let params: ConversationParamModel = {
            page: data.page,
            page_size: data.pageSize,
            is_track: data.filter?.is_track,
            is_link: data.filter?.is_link ? data.filter?.is_link : undefined,
            is_important: data.filter?.is_important,
            is_seen: data.filter?.is_seen,
            is_spam: data.filter?.is_spam,
            is_done: data.filter?.is_done,
            search: data.filter?.keyword,
            tags: data.filter?.tags.map(x => x.id!),
            time_msg_start: data.filter?.time_msg_start,
            time_msg_end: data.filter?.time_msg_end,
            sns_account_ids: data.filter?.accounts_ids && data.filter?.accounts_ids?.length > 0 ? data.filter?.accounts_ids : undefined
        }
        data.isLoading = true;
        let res = await sChatSocketService.getConversations(params);
        data.isLoading = false;
        let tempIds: number[] = []
        if (res.status) {
            for (let index = 0; index < res.data.length; index++) {
                const element = res.data[index];
                if (data.conversationIds.findIndex(x => x === element.id) === -1) {
                    tempIds.push(element.id!);
                }
            }
            await addConversation(res.data);
            data.total = res.total;
            data.conversationIds = [...data.conversationIds, ...tempIds];
        }

        // getListConversation();
    }

    useEffect(() => {
        if (sChatSocketService.state === CHAT_STATE.CONNECTED) {
            refresh();
        }
    }, [sChatSocketService.state, data?.filter?.is_link, data?.filter?.time_msg_start, data.filter?.time_msg_end, data.filter?.tags, data?.filter?.accounts_ids, data.filter?.is_done, data.filter?.is_important, data.filter?.is_seen, data.filter?.is_spam, data.filter?.is_track, data.filter?.keyword])

    useEffect(() => {
        if (sChatSocketService.state === CHAT_STATE.CONNECTED) {
            getListConversation();
        }
    }, [data.conversationIds, sChatSocketService.state])

    const getListConversation = async () => {
        let lst = await getConversationWithIds(data.conversationIds);
        let temps = lst.sort((a, b) => {
            const hasLatestMessageA = a.latest_message !== undefined && a.latest_message !== null;
            const hasLatestMessageB = b.latest_message !== undefined && b.latest_message !== null;
            if (hasLatestMessageA && !hasLatestMessageB) {
                return -1; // Đối tượng A có latest_message, B không có, A ở trên
            } else if (!hasLatestMessageA && hasLatestMessageB) {
                return 1; // Đ
            } else if (hasLatestMessageA && hasLatestMessageB) {
                // Cả hai đều có latest_message, sắp xếp theo created_at
                const dateA = moment(a.latest_message?.created_at).valueOf();
                const dateB = moment(b.latest_message?.created_at).valueOf();
                return dateB - dateA;
            } else {
                return 0; // Cả hai đều không có latest_message, không thay đổi thứ tự
            }
        });
        data.list = JSON.parse(JSON.stringify(temps));
    }

    const hasMore = (): boolean => {
        return (data.total === undefined || (data.total > 0 && data.total > data.list.length) && !data.isLoading);
    }

    const fetchMore = useCallback(() => {
        if (data.isLoading) return;
        data.page = data.page + 1;
        fetchData();
    }, [data.page, data.isLoading])


    const refresh = useCallback(() => {
        data.list = [];
        data.conversationIds = [];
        data.page = 1;
        fetchData();
    }, []);

    const onSeenConversation = async (conversation_id: number) => {
        getListConversation();
    }

    const onUpdateConversation = async (conversation: ConversationModel) => {
        getListConversation();
    }

    const onNewMessageConversation = async (message: MessageModel) => {
        getListConversation();
    }

    const onNewConversation = async (conversation: ConversationModel) => {
        if (conversation)
            data.conversationIds = [conversation.id!, ...data.conversationIds];
    }

    useEffect(() => {
        window.eventEmiter.on('newConversation', onNewConversation)
        return () => {
            window.eventEmiter.off('newConversation', onNewConversation)
        }
    }, [])

    useEffect(() => {
        window.eventEmiter.on('newMessageConversation', onNewMessageConversation)
        return () => {
            window.eventEmiter.off('newMessageConversation', onNewMessageConversation)
        }
    }, [])

    useEffect(() => {
        window.eventEmiter.on('updateConversation', onUpdateConversation)
        return () => {
            window.eventEmiter.off('updateConversation', onUpdateConversation)
        }
    }, [])

    useEffect(() => {
        window.eventEmiter.on('seenConversation', onSeenConversation)
        return () => {
            window.eventEmiter.off('seenConversation', onSeenConversation)
        }
    }, [])

    return {
        data,
        onToggleFilter,
        fetchMore,
        hasMore,
    }
}