import { CutSignOfVietNamese } from 'core-common';
import { ContactModel, ConversationModel, CustomerModel } from 'core-model';
import { ContactAPI, CustomerAPI } from 'core-server';
import { TypeAccountChat, sChatSocketService } from 'core-service';
import { useCoreStores } from 'core-store';
import { makeObservable, observable } from 'mobx';
import { observer } from "mobx-react";
import React, { useContext, useState } from "react";
import { useContact } from 'src/database/contact';
import { useConversation } from 'src/database/conversation';
import { useCustomer } from 'src/database/customer';

export class DataManagerChat {
    @observable showInfo: boolean = false;
    @observable isActiveOrder: boolean = false;
    @observable page: number = 1;
    @observable pageSize: number = 15;
    @observable total?: number;
    @observable detailConversation?: ConversationModel = undefined;
    @observable detailContact?: ContactModel = undefined;
    @observable detailCustomer?: CustomerModel = undefined;
    @observable isExpanseInfo: boolean = false;

    constructor() {
        makeObservable(this)
    }
}

export class FilterManagerChatType {
    constructor() {
        makeObservable(this)
    }
}

export class ManagerChatContextType {
    data?: DataManagerChat;
    selectContact!: (contact: ContactModel) => void;
    selectPeopleConversation!: (conversation: ConversationModel) => void;
    onUpdateContact!: (contact: ContactModel) => Promise<void>;
    updateInfoContact!: (contact: ContactModel) => Promise<void>;
    updateInfoCustomer!: (customer: CustomerModel) => Promise<void>;
    onUpdateCustomer!: (customer: CustomerModel) => Promise<void>;
    onAddNewContact!: () => Promise<any>;
    selectCustomer!: (customer: CustomerModel) => void;
    onAddNewCustomer!: () => Promise<any>;
    updateConver!: (param) => Promise<ConversationModel>;
}

export const ManagerChatContext = React.createContext<ManagerChatContextType>({
    data: undefined,
    selectContact: () => { },
    selectPeopleConversation: () => { },
    onUpdateContact: () => new Promise(() => { }),
    updateInfoContact: () => new Promise(() => { }),
    onAddNewContact: () => new Promise(() => { }),
    onAddNewCustomer: () => new Promise(() => { }),
    selectCustomer: () => { },
    onUpdateCustomer: () => new Promise(() => { }),
    updateConver: () => new Promise(() => { }),
    updateInfoCustomer: () => new Promise(() => { }),
})

export function useManagerChatContext(): ManagerChatContextType {
    return useContext(ManagerChatContext)
}

interface IProviderProps {
    children: React.ReactNode;
    type: TypeAccountChat
}

export const ManagerChatContextProvider = observer(({ children, type }: IProviderProps) => {
    const context = useProviderManagerChatContext(type);
    return (
        <ManagerChatContext.Provider value={{ ...context }}>
            {children}
        </ManagerChatContext.Provider>
    )
})

function useProviderManagerChatContext(type): ManagerChatContextType {
    const [data, setData] = useState<DataManagerChat>(new DataManagerChat())
    const { getDetailConversation, updateConversation } = useConversation();
    const { updateContact, addContact } = useContact();
    const { updateCustomer, addCustomer } = useCustomer();
    const { cacheStore } = useCoreStores();

    const selectCustomer = async (customer: CustomerModel) => {
        data.detailContact = undefined;
        data.detailCustomer = customer;
        let converTemp = customer.conversation_ids?.find(x => x.type === type);
        if (converTemp) {
            let conversation = await getDetailConversation(converTemp.id!);
            data.detailConversation = conversation;
        } else {
            data.detailConversation = undefined;
        }

    }

    const selectContact = async (contact: ContactModel) => {
        data.detailCustomer = undefined
        data.detailContact = contact;
        let converTemp = contact.conversation_ids?.find(x => x.type === type);
        if (converTemp) {
            let conversation = await getDetailConversation(converTemp.id!);
            data.detailConversation = conversation;
        } else {
            data.detailConversation = undefined;
        }
    }

    const selectPeopleConversation = async (conversation: ConversationModel) => {
        data.detailConversation = conversation;
        data.detailContact = undefined;
        data.detailCustomer = undefined;
    }

    const updateInfoCustomer = async (item: CustomerModel) => {

        let res = await CustomerAPI.updateCustomer(item.id!, { ...JSON.parse(JSON.stringify(item)) });
        if (res.Status) {
            let dataTemp = {
                ...item,
                // tags: typeof item.tags === "string" ? JSON.parse(item.tags) : item.tags
            }
            Object.assign(data!.detailCustomer!, dataTemp);
            await updateCustomer(data.detailCustomer!);
            window.eventEmiter.emit('refreshCustomer')
        }
    }

    const updateInfoContact = async (item: ContactModel) => {
        let res = await ContactAPI.updateContact(item.id!, { ...JSON.parse(JSON.stringify(item)) });
        if (res.Status) {
            let dataTemp = {
                ...res.Data.data,
                // tags: typeof res.Data.data.tags === "string" ? JSON.parse(res.Data.data.tags) : res.Data.data.tags
            }
            Object.assign(data!.detailContact!, dataTemp);
            await updateContact(data.detailContact!);
            window.eventEmiter.emit('refreshContact')
        }
    }

    const onUpdateContact = async (item: ContactModel) => {
        let converTemp = item.conversation_ids || [];
        if (converTemp.find(x => x.id == data?.detailConversation?.id)) {
            return;
        }
        let userConversation = data?.detailConversation?.users.find((item) => item.sns_friend_id === data.detailConversation?.sns_friend_id);
        converTemp.push({
            id: data?.detailConversation?.id,
            name: userConversation?.name,
            type: data?.detailConversation?.type,
            avatar: data?.detailConversation?.avatar
        })

        let res = await ContactAPI.updateContact(item.id!, { ...item, conversation_ids: converTemp });
        if (res.Status) {
            let dataTemp = {
                ...res.Data.data,
                // tags: typeof res.Data.data.tags === "string" ? JSON.parse(res.Data.data.tags) : res.Data.data.tags
            }
            data!.detailContact = dataTemp;
            await updateConver({ ...data.detailConversation, lead_id: String(res.Data.data.id) })
            await updateContact(res.Data.data)
            window.eventEmiter.emit('refreshContact')
        }
    }

    const onUpdateCustomer = async (item: CustomerModel) => {
        let converTemp = item.conversation_ids || [];
        if (converTemp.find(x => x.id == data?.detailConversation?.id)) {
            return;
        }
        let userConversation = data?.detailConversation?.users.find((item) => item.sns_friend_id === data.detailConversation?.sns_friend_id);
        converTemp.push({
            id: data?.detailConversation?.id,
            name: userConversation?.name,
            type: data?.detailConversation?.type,
            avatar: data?.detailConversation?.avatar
        })

        let res = await CustomerAPI.updateCustomer(item.id!, { ...item, conversation_ids: converTemp });
        if (res.Status) {
            let dataTemp = {
                ...res.Data.data,
                // tags: typeof res.Data.data.tags === "string" ? JSON.parse(res.Data.data.tags) : res.Data.data.tags
            }
            data!.detailCustomer = dataTemp;
            await updateConver({ ...data.detailConversation, customer_id: String(res.Data.data.id) })
            await updateCustomer(res.Data.data);
            window.eventEmiter.emit('refreshCustomer')
        }
    }

    const onAddNewContact = async () => {
        try {
            let accountChat = cacheStore.accountChat.find(x => x.sns_account_id === data.detailConversation?.sns_account_id);
            let paramSource = {
                name: accountChat.name,
                code: CutSignOfVietNamese(String(accountChat.name).toLowerCase()).replace(/ /g, '_')
            }
            let resSource = await ContactAPI.addLeadSource(paramSource);
            let result = data.detailConversation?.users.find(x => x.sns_friend_id === data.detailConversation?.sns_friend_id);
            let param = {
                fullname: result?.name ? result?.name : undefined,
                phone_number: result?.phone ? result?.phone : undefined,
                email: result?.email ? result?.email : undefined,
                source: resSource.Status ? [resSource.Data.data.code] : [paramSource.code],
                conversation_ids: [{
                    id: data?.detailConversation?.id,
                    name: result?.name,
                    type: data?.detailConversation?.type,
                    avatar: data?.detailConversation?.avatar
                }]
            };
            let res = await ContactAPI.createContactFull(param);
            return res;
        } catch (e) {
            return null;
        }
        // if (res.Status) {
        //     let paramSChat = {
        //         conversation_id: data?.detailConversation?.id,
        //         lead_id: String(res.Data.data.id)
        //     }
        //     let resSchat = await sChatSocketService.updateConversation(paramSChat)
        //     await updateConversation(resSchat.data);

        //     await addContact(res.Data.data)
        //     data.detailConversation = resSchat.data;
        //     window.eventEmiter.emit('refreshConversation')
        //     window.eventEmiter.emit('refreshContact')
        //     return resSchat.data;
        // }
    }

    const onAddNewCustomer = async () => {
        try {
            let accountChat = cacheStore.accountChat.find(x => x.sns_account_id === data.detailConversation?.sns_account_id);
            let paramSource = {
                name: accountChat.name,
                code: CutSignOfVietNamese(String(accountChat.name).toLowerCase()).replace(/ /g, '_')
            }
            let resSource = await ContactAPI.addLeadSource(paramSource);

            let result = data.detailConversation?.users.find(x => x.sns_friend_id === data.detailConversation?.sns_friend_id);
            let param = {
                fullname: result?.name ? result?.name : undefined,
                phone_number: result?.phone ? result?.phone : undefined,
                email: result?.email ? result?.email : undefined,
                source: resSource.Status ? [resSource.Data.data.code] : [paramSource.code],
                conversation_ids: [{
                    id: data?.detailConversation?.id,
                    name: result?.name,
                    type: data?.detailConversation?.type,
                    avatar: data?.detailConversation?.avatar
                }]
            };
            let res = await CustomerAPI.createCustomer(param);
            return res;
        } catch (e) {
            return null;
        }
        // if (res.Status) {
        //     let paramSChat = {
        //         conversation_id: data?.detailConversation?.id,
        //         customer_id: String(res.Data.data.id)
        //     }
        //     let resSchat = await sChatSocketService.updateConversation(paramSChat)
        //     await updateConversation(resSchat.data);
        //     await addCustomer(res.Data.data)
        //     data.detailConversation = resSchat.data;
        //     window.eventEmiter.emit('refreshConversation')
        //     window.eventEmiter.emit('refreshCustomer')
        //     return resSchat.data;
        // }
    }

    const updateConver = async (param) => {
        let result = param?.users.find(x => x.sns_friend_id === param?.sns_friend_id);
        let paramSChat = {
            ...param,
            conversation_id: param.id,
            customer_id: param?.customer_id ? String(param?.customer_id) : null,
            lead_id: param?.lead_id ? String(param?.lead_id) : null,
            name: result?.name,
            email: result?.email,
            phone: result?.phone,
        }
        let resSchat = await sChatSocketService.updateConversation(paramSChat);
        let dataTemp = {
            ...resSchat.data,
            // tags: typeof resSchat.data.tags === "string" ? JSON.parse(resSchat.data.tags) : resSchat.data.tags
        }
        if (dataTemp?.id) {
            await updateConversation(dataTemp);
            window.eventEmiter.emit('updateConversation', dataTemp)
        }
        return resSchat.data;
    }

    return {
        data,
        selectContact,
        selectPeopleConversation,
        onUpdateContact,
        onAddNewContact,
        selectCustomer,
        onUpdateCustomer,
        onAddNewCustomer,
        updateConver,
        updateInfoContact,
        updateInfoCustomer,
    }
}