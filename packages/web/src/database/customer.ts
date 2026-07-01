import { CustomerModel, MessageModel } from "core-model";
import { CustomerAPI } from "core-server";
import { sChatSocketService } from "core-service";
import { useStores } from "web-store";
import { useConversation } from "./conversation";
import { DatabaseStores, useDatabase } from "./useDatabase";


export type CustomerType = {
    getCustomers: () => Promise<CustomerModel[]>;
    addCustomer: (data: CustomerModel[]) => Promise<void>;
    getDetailCustomer: (id: number) => Promise<CustomerModel>;
    updateCustomer: (data: CustomerModel) => Promise<void>;
    updateLastMessageCustomer: (data: MessageModel) => Promise<void>;
    getCustomerWithIds: (ids: number[]) => Promise<CustomerModel[]>;
}

export function useCustomer(): CustomerType {
    const { getAll, getDetail, add, update } = useDatabase();
    const { conversationStore } = useStores()
    const { getDetailConversation } = useConversation();

    const getCustomerWithIds = async (ids: number[]): Promise<CustomerModel[]> => {
        try {
            let res = await getAll<CustomerModel>(DatabaseStores.Customer);
            let result: CustomerModel[] = [];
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

    const getCustomers = async (): Promise<CustomerModel[]> => {
        let res = await getAll<CustomerModel>(DatabaseStores.Customer);
        for (let index = 0; index < res.length; index++) {
            const element = res[index];
            element.countMessageSeen = 0;
            if (element.conversation_ids) {
                for (let j = 0; j < element.conversation_ids.length; j++) {
                    const itemCon = element.conversation_ids[j];

                    let check = conversationStore.conversationNotif.find(x => x.id === itemCon.id);
                    if (check) {
                        element.countMessageSeen += check.count;
                    }
                    if (!element.avatar) {
                        let conDB = await getDetailConversation(Number(itemCon.id))
                        if (!conDB) {
                            let res = await sChatSocketService.getConversation({ conversation_id: itemCon.id })
                            if (res.status) {
                                conDB = res.data;
                            }
                        }
                        if (conDB)
                            element.avatar = conDB?.users?.find(x => x.sns_friend_id === conDB?.sns_friend_id)?.avatar
                    }
                }
            }
        }
        return res;
    }
    const getDetailCustomer = async (id: number): Promise<CustomerModel> => {
        let res = await getDetail<CustomerModel>(DatabaseStores.Customer, id);
        return res;
    }

    const addCustomer = async (data: CustomerModel[]) => {
        let newData: CustomerModel[] = [];
        for (let index = 0; index < data.length; index++) {
            const element = data[index];
            let oldItem = await getDetailCustomer(Number(element.id));
            if (oldItem) {
                element.latest_message = oldItem.latest_message;
                element.avatar = oldItem.avatar;
            }
            newData.push(element);
        }
        let res = await add<CustomerModel>(DatabaseStores.Customer, data);
        // return res;
    }

    const updateCustomer = async (data: CustomerModel) => {
        let res = await update<CustomerModel>(DatabaseStores.Customer, JSON.parse(JSON.stringify(data)));
        // return res;
    }

    const updateLastMessageCustomer = async (lastMessage: MessageModel) => {
        let res = await sChatSocketService.getConversation({ conversation_id: lastMessage.conversation_id })
        console.log('updateLastMessageCustomer', res)
        if (!res.data?.customer_id || res.data?.customer_id === null || res.data?.customer_id === "null") return;
        let customerDetail: CustomerModel | undefined = undefined;
        let resCustomer = await getDetailCustomer(Number(res.data?.customer_id));
        if (resCustomer) {
            customerDetail = resCustomer;
        }
        if (!customerDetail) {
            let resContact = await CustomerAPI.detailCustomer(res.data.customer_id);
            if (resContact.Status) {
                customerDetail = resContact.Data.data;
            }
        }
        if (customerDetail) {
            customerDetail.latest_message = lastMessage;
            await update<CustomerModel>(DatabaseStores.Customer, JSON.parse(JSON.stringify(customerDetail)));
            window.eventEmiter.emit("refreshCustomer")
        }
    }

    return {
        getCustomers,
        addCustomer,
        getDetailCustomer,
        updateCustomer,
        updateLastMessageCustomer,
        getCustomerWithIds,
    }
}