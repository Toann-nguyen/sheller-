import { ContactModel, IUser, TagModel } from 'core-model';
import { ContactAPI } from 'core-server';
import { sChatSocketService } from 'core-service';
import { makeObservable, observable } from 'mobx';
import { observer } from "mobx-react";
import moment from 'moment';
import React, { useCallback, useContext, useEffect, useRef, useState } from "react";
import { useContact } from 'src/database/contact';
import { useConversation } from 'src/database/conversation';
import { useStores } from 'web-store';
class FilterContact {
    @observable keyword?: string = "";
    @observable tags: TagModel[] = [];
    @observable care_by_users: IUser[] = [];
    constructor() {
        makeObservable(this)
    }
}
export class DataContactChat {
    @observable list: ContactModel[] = [];
    @observable listDefault: ContactModel[] = [];
    @observable showInfo: boolean = false;
    page: number = 1;
    pageSize: number = 100;
    @observable total!: number;
    @observable isLoading: boolean = false;
    @observable filter?: FilterContact = new FilterContact();
    @observable isFullTag: boolean = true;


    constructor() {
        makeObservable(this)
    }
}

export class FilterContactType {
    constructor() {
        makeObservable(this)
    }
}

export class ContactContextType {
    data?: DataContactChat;
    fetchMore!: () => void;
    hasMore!: () => boolean;
}

export const ContactContext = React.createContext<ContactContextType>({
    data: undefined,
    fetchMore: () => { },
    hasMore: () => false,
})

export function useContactContext(): ContactContextType {
    return useContext(ContactContext)
}

interface IProviderProps {
    children: React.ReactNode
}

export const ContactContextProvider = observer(({ children }: IProviderProps) => {
    const context = useProviderContactContext();
    return (
        <ContactContext.Provider value={{ ...context }}>
            {children}
        </ContactContext.Provider>
    )
})

function useProviderContactContext(): ContactContextType {
    const [data, setData] = useState<DataContactChat>(new DataContactChat())
    const { addContact, getContacts } = useContact();
    const page = useRef(1);
    const pageSize = useRef(15);
    const { conversationStore } = useStores();
    const { getDetailConversation } = useConversation();

    const getDataDB = async () => {

        // if (data?.filter?.keyword && data.filter.keyword.length > 0) {
        //     let lst: ContactModel[] = [];
        //     for (let index = 0; index < data.listDefault.length; index++) {
        //         const element = data.listDefault[index];
        //         let keyStr = JSON.parse(JSON.stringify(data.filter.keyword));
        //         if (element.fullname) {
        //             let fullName = JSON.parse(JSON.stringify(element.fullname));
        //             if (CutSignOfVietNamese(fullName).includes(CutSignOfVietNamese(keyStr)))
        //                 lst.push(element);
        //         }
        //     }
        //     data.list = lst;
        // } else {
        //     data.list = JSON.parse(JSON.stringify(data.listDefault));
        // }
        // if (data.filter?.tags && data.filter?.tags.length > 0) {
        //     let lstTemp: ContactModel[] = [];
        //     for (let index = 0; index < data.list.length; index++) {
        //         const element = data.list[index];
        //         if (element.tags && element.tags.length > 0) {
        //             const ids1 = data.filter?.tags.map(item => item.id);
        //             const ids2 = element.tags.map(item => item.id);
        //             const commonIds = ids1.filter(id => ids2.includes(id));
        //             if (commonIds.length > 0) {
        //                 lstTemp.push(element);
        //             }
        //         }
        //     }
        //     data.list = lstTemp;
        // }
    }

    useEffect(() => {
        refresh();
    }, [data.filter?.keyword, data.filter?.tags])

    const fetchData = async () => {
        data.isLoading = true;
        let param = {
            page: page.current,
            page_size: pageSize.current,
            query: data.filter?.keyword,
            tags: data.filter?.tags.map(item => item.id)
        }
        const res = await ContactAPI.listContact(param);
        data.isLoading = false;
        if (res.Status) {
            for (let index = 0; index < res.Data.data.length; index++) {
                const element: any = res.Data.data[index];
                element.countMessageSeen = 0;
                if (element?.conversation_ids && element?.conversation_ids != null && element?.conversation_ids.length > 0) {
                    for (let j = 0; j < element.conversation_ids.length; j++) {
                        const itemCon = element.conversation_ids[j];
                        if (!itemCon?.id) continue;
                        let check = conversationStore.conversationNotif.find(x => x.id === itemCon.id);
                        if (check) {
                            element.countMessageSeen += check.count;
                        }
                        if (!element?.avatar) {
                            let conDB = await getDetailConversation(Number(itemCon?.id))
                            if (!conDB) {
                                let res = await sChatSocketService.getConversation({ conversation_id: itemCon.id })
                                if (res && res.status) {
                                    conDB = res.data;
                                }
                            }
                            if (conDB) {
                                element.avatar = conDB?.users?.find(x => x.sns_friend_id === conDB?.sns_friend_id)?.avatar
                                element.latest_message = conDB?.latest_message;
                            }
                        }
                    }
                }
                if (data.list.findIndex((x: any) => x.id === element.id) === -1) {
                    data.list = [...data.list, element];
                }
            }
            getSortContact();
            // await addContact(dataTemp)
            data.total = res.Data.total;
        }
    }

    const getSortContact = useCallback(async () => {
        data.list.sort((a, b) => {
            const hasLatestMessageA = a.latest_message !== undefined && a.latest_message !== null;
            const hasLatestMessageB = b.latest_message !== undefined && b.latest_message !== null;
            const hasCreatedContactA = a.created_at !== undefined && b.created_at !== null;
            const hasCreatedContactB = b.created_at !== undefined && b.created_at !== null;
            if (hasLatestMessageA && !hasLatestMessageB) {
                return -1; // Đối tượng A có latest_message, B không có, A ở trên
            } else if (!hasLatestMessageA && hasLatestMessageB) {
                return 1; // Đ
            } else if (hasLatestMessageA && hasLatestMessageB) {
                // Cả hai đều có latest_message, sắp xếp theo created_at
                const dateA = moment(a.latest_message?.created_at).valueOf();
                const dateB = moment(b.latest_message?.created_at).valueOf();
                return dateB - dateA;
            } else if (hasCreatedContactA && hasCreatedContactB) {
                const dateA = moment(a.created_at, "YYYY-MM-DD HH:mm:ss").valueOf();
                const dateB = moment(b.created_at, "YYYY-MM-DD HH:mm:ss").valueOf();
                return dateB - dateA;
            }
            else {
                return 0; // Cả hai đều không có latest_message, không thay đổi thứ tự
            }
        });
    }, [data.list])

    const refresh = async () => {
        console.log('refresh')
        data.list = [];
        page.current = 1;
        await fetchData();
    }

    const fetchMore = async () => {
        page.current = page.current + 1;
        await fetchData();
    }

    const hasMore = (): boolean => {
        if (data.filter?.keyword) {
            return false;
        }
        return (data.total === undefined || (data.total > 0 && data.total > data.list.length) && !data.isLoading);
    }

    const updateLastMessageContact = async (lastMessage: any) => {
        let res = await sChatSocketService.getConversation({ conversation_id: lastMessage.conversation_id })
        if (!res.status || !res.data?.lead_id) return;
        let contactDetail: ContactModel | undefined = data.list.find((x: any) => x.id === res.data.lead_id);
        if (!contactDetail) {
            let resContact = await ContactAPI.detailContact(res.data.lead_id);
            if (resContact.Status) {
                contactDetail = resContact.Data.data;
                if (contactDetail)
                    data.list.push(contactDetail);
            }
        }

        if (contactDetail) {
            data.list = data.list.map((item) => {
                if (item.id === contactDetail?.id) {
                    item.latest_message = lastMessage;
                }
                return item;
            })
            getSortContact();
        }
    }

    useEffect(() => {
        window.eventEmiter.on('updateLastMessageContact', updateLastMessageContact)
        return () => {
            window.eventEmiter.off('updateLastMessageContact', updateLastMessageContact)
        }
    }, [])

    useEffect(() => {
        window.eventEmiter.on('refreshContact', refresh)
        return () => {
            window.eventEmiter.off('refreshContact', refresh)
        }
    }, [])

    return {
        data,
        fetchMore,
        hasMore,
    }
}