import { ContactModel, MessageModel } from "core-model";
import { ContactAPI } from "core-server";
import { sChatSocketService } from "core-service";
import { useStores } from "web-store";
import { useConversation } from "./conversation";
import { DatabaseStores, useDatabase } from "./useDatabase";


export type ContactType = {
    getContacts: () => Promise<ContactModel[]>;
    getContactWithIds: (ids: number[]) => Promise<ContactModel[]>;
    addContact: (data: ContactModel[]) => Promise<void>;
    getDetailContact: (id: number) => Promise<ContactModel>;
    updateContact: (data: ContactModel) => Promise<void>;
    updateLastMessageContact: (data: MessageModel) => Promise<void>;
}

export function useContact(): ContactType {
    const { getAll, getDetail, add, update } = useDatabase();
    const { getDetailConversation } = useConversation();
    const { conversationStore } = useStores();

    const getContactWithIds = async (ids: number[]): Promise<ContactModel[]> => {
        try {
            let res = await getAll<ContactModel>(DatabaseStores.Contact);
            let result: ContactModel[] = [];
            for (let index = 0; index < res.length; index++) {
                const element = res[index];
                if (ids.includes(Number(element.id))) {
                    const element = res[index];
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
                                    element.avatar = conDB?.users?.find(x => x.sns_friend_id === conDB?.sns_friend_id)?.avatar;
                                    element.latest_message = conDB?.latest_message;
                                }
                            }
                        }
                    }
                    result.push(element);
                }
            }

            return result;
        } catch (error) {
            return [];
        }
    }

    const getContacts = async (): Promise<ContactModel[]> => {
        try {
            let res = await getAll<ContactModel>(DatabaseStores.Contact);
            for (let index = 0; index < res.length; index++) {
                const element = res[index];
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
                                element.avatar = conDB?.users?.find(x => x.sns_friend_id === conDB?.sns_friend_id)?.avatar;
                                element.latest_message = conDB?.latest_message;
                            }


                        }
                    }
                }
            }
            return res;
        } catch (error) {
            return [];
        }
    }
    const getDetailContact = async (id: number): Promise<ContactModel> => {
        let res = await getDetail<ContactModel>(DatabaseStores.Contact, id);
        return res;
    }

    const addContact = async (data: ContactModel[]) => {
        let newData: ContactModel[] = [];
        for (let index = 0; index < data.length; index++) {
            const element = data[index];
            let oldItem = await getDetailContact(Number(element.id));
            if (oldItem) {
                element.latest_message = oldItem.latest_message;
                element.avatar = oldItem.avatar;
            }
            newData.push(element);
        }
        let res = await add<ContactModel>(DatabaseStores.Contact, newData);
        // return res;
    }

    const updateContact = async (data: ContactModel) => {
        await update<ContactModel>(DatabaseStores.Contact, JSON.parse(JSON.stringify(data)));
        // return res;
    }

    const updateLastMessageContact = async (lastMessage: MessageModel) => {
        let res = await sChatSocketService.getConversation({ conversation_id: lastMessage.conversation_id })
        if (!res.data?.lead_id || res.data?.lead_id === null || res.data?.lead_id === "null") return;
        let contactDetail: ContactModel | undefined = undefined;
        let resContact = await getDetailContact(Number(res.data.lead_id));
        if (resContact) {
            contactDetail = resContact;
        }
        if (!contactDetail) {
            let resContact2 = await ContactAPI.detailContact(res.data.lead_id);
            if (resContact2.Status) {
                contactDetail = resContact2.Data.data;
            }
        }
        if (contactDetail) {
            contactDetail.latest_message = lastMessage;
            await update<ContactModel>(DatabaseStores.Contact, contactDetail);
            window.eventEmiter.emit("updateLastMessageContact", contactDetail.id)
        }
    }

    return {
        getContacts,
        addContact,
        getDetailContact,
        updateContact,
        updateLastMessageContact,
        getContactWithIds,
    }
}