import { ContactModel, IUser, TagModel } from 'core-model';
import { ContactAPI } from 'core-server';
import { makeObservable, observable } from 'mobx';
import { observer } from "mobx-react";
import moment from 'moment';
import React, { useCallback, useContext, useEffect, useState } from "react";
import { useContact } from 'src/database/contact';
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
    @observable page: number = 1;
    @observable pageSize: number = 15;
    @observable total!: number;
    @observable isLoading: boolean = false;
    @observable filter?: FilterContact = new FilterContact();
    @observable isFullTag: boolean = true;
    @observable contactIds: number[] = [];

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
    const { addContact, getContacts, getContactWithIds } = useContact()

    useEffect(() => {
        if (data.contactIds.length > 0)
            getContactDB();
    }, [data.contactIds])

    useEffect(() => {
        refresh();
    }, [data.filter?.keyword, data.filter?.tags, data.filter?.care_by_users])

    const fetchData = useCallback(async () => {
        data.isLoading = true;
        let param = {
            page: data.page,
            page_size: data.pageSize,
            query: data.filter?.keyword,
            tags: data.filter?.tags.map(item => item.id),
            assign_to_id: data.filter?.care_by_users.map(item => item.id)
        }
        const res = await ContactAPI.listContact(param);
        data.isLoading = false;
        if (res.Status) {
            let idsTemp: number[] = []
            let dataTemp = res.Data.data.map((item) => {
                if (data.contactIds.findIndex(x => x === item.id) === -1) {
                    idsTemp.push(item.id);
                }
                return {
                    ...item,
                }
            })
            await addContact(dataTemp);
            data.total = res.Data.total;
            data.contactIds = [...data.contactIds, ...idsTemp];
        }
    }, [data.contactIds, data.page, data.pageSize, data.filter?.keyword, data.filter?.tags, data.filter?.care_by_users])

    const getContactDB = useCallback(async () => {
        let lst = await getContactWithIds(data.contactIds);
        let dataTemp = lst.sort((a, b) => {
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
        data.list = JSON.parse(JSON.stringify(dataTemp));
    }, [data.contactIds])

    const refresh = useCallback(() => {
        data.list = [];
        data.page = 1;
        data.contactIds = [];
        fetchData();
    }, [])

    const fetchMore = useCallback(() => {
        if (data.isLoading) return;
        data.page = data.page + 1;
        fetchData();
    }, [data.page])

    const hasMore = (): boolean => {
        return (data.total === undefined || (data.total > 0 && data.total > data.list.length) && !data.isLoading);
    }

    const onUpdateLastMessage = async (id: number) => {
        if (id) {
            let ids: number[] = data.contactIds.filter(x => x !== id);
            data.contactIds = [id, ...ids];
        }
    }

    useEffect(() => {
        window.eventEmiter.on('updateLastMessageContact', onUpdateLastMessage)
        return () => {
            window.eventEmiter.off('updateLastMessageContact', onUpdateLastMessage)
        }
    }, [])

    useEffect(() => {
        window.eventEmiter.on('refreshContact', getContactDB)
        return () => {
            window.eventEmiter.off('refreshContact', getContactDB)
        }
    }, [])

    return {
        data,
        fetchMore,
        hasMore,
    }
}