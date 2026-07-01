import { Modal } from "antd";
import { ListContactProvider, ListCustomerProvider } from "core-modules";
import { observer } from "mobx-react";
import { useEffect, useMemo, useState } from "react";
import { useTranslation } from "react-i18next";
import { useManagerChatContext } from "src/context/chat/manager-chat-context";
import { hideLoading, showLoading } from "web-common";
import { CollapseExtend } from "web-components";
const { confirm } = Modal;

export const SuggestContact = observer(() => {
    const [isShowContactSuggest, setShowContactSuggest] = useState<boolean>(true);
    const [t] = useTranslation("chat");
    const { data, onUpdateCustomer, onUpdateContact } = useManagerChatContext();
    let contactProvider = useMemo(() => {
        let p = new ListContactProvider();
        p.pageSize = 5;
        return p;
    }, []);

    let userFriend = data?.detailConversation?.users.find(x => x.sns_friend_id === data?.detailConversation?.sns_friend_id)
    useEffect(() => {
        contactProvider.clear();
        if (userFriend) {
            let keyQuery: string = "";
            if (userFriend.email) {
                keyQuery = userFriend.email;
            }
            if (userFriend.phone) {
                keyQuery = userFriend.phone;
            }
            if (keyQuery) {
                contactProvider.setFilter({ ...contactProvider.filter, query: keyQuery })
                contactProvider.refreshData();
            }
        }
    }, [data?.detailConversation, userFriend?.email, userFriend?.phone])

    let customerProvider = useMemo(() => {
        let p = new ListCustomerProvider();
        p.pageSize = 5;
        return p;
    }, []);

    useEffect(() => {
        customerProvider.clear();
        if (userFriend) {
            if (userFriend.phone) {
                customerProvider.setFilter({ ...customerProvider.filter, query: userFriend.phone })
            } else if (userFriend.email) {
                customerProvider.setFilter({ ...customerProvider.filter, query: userFriend.email })
            }
            if (customerProvider.filter?.query)
                customerProvider.refreshData();

        }
    }, [data?.detailConversation, userFriend?.email, userFriend?.phone])

    const onLink = (item, type: "contact" | "customer") => {
        confirm({
            title: t("confirm_link"),
            content: t("content_link_contact"),
            async onOk() {
                showLoading();
                if (type == "customer")
                    await onUpdateCustomer(item)
                if (type === 'contact')
                    await onUpdateContact(item);
                hideLoading();
            },
            onCancel() {
                console.log('Cancel');
            },
        });
    }


    if (contactProvider.data.length === 0) return null;
    return (
        <div className="border-b">
            <div className="px-3 py-2 flex flex-row items-center justify-between">
                <span className="font-medium">{t("suggest_link")}</span>
                <button onClick={() => { setShowContactSuggest(!isShowContactSuggest) }}>
                    <span className="text-blue-400 underline">{isShowContactSuggest ? t("hide_suggest") : t("show_suggest")}</span>
                </button>
            </div>
            <CollapseExtend isOpen={isShowContactSuggest && (!!userFriend?.email || !!userFriend?.phone)}>
                <div className="px-3">
                    <span className="text-lxs text-gray-500">{t("description_link")}</span>
                </div>
                <div className="overflow-y-auto max-h-[300px] flex flex-col">
                    {contactProvider.data.map((item, index) =>
                        <div key={index} className="group flex flex-row justify-between border-b px-3 py-2 space-x-2">
                            <div className="flex flex-row space-x-2">
                                <img
                                    src={item.avatar || "/images/app/avatar-default.png"}
                                    className="w-10 h-10 rounded-full border"
                                />
                                <div className="flex flex-col">
                                    <span className="font-medium">{item.fullname}</span>
                                    <span className="text-xs">{item.phone_number}</span>
                                    <span className="text-xs">{item.email}</span>
                                </div>
                            </div>
                            <button className="group-hover:visible invisible "
                                onClick={() => onLink(item, "contact")}
                            >
                                <span className="text-blue-400 underline">{t("link")}</span>
                            </button>
                        </div>
                    )}
                    {customerProvider.data.map((item, index) =>
                        <div key={index} className="group flex flex-row justify-between border-b px-3 py-2 space-x-2">
                            <div className="flex flex-row space-x-2">
                                <img
                                    src={item.avatar || "/images/app/avatar-default.png"}
                                    className="w-10 h-10 rounded-full border"
                                />
                                <div className="flex flex-col">
                                    <span className="font-medium">{item.fullname}</span>
                                    <span className="text-xs">{item.phone_number}</span>
                                    <span className="text-xs">{item.email}</span>
                                </div>
                            </div>
                            <button className="group-hover:visible invisible "
                                onClick={() => onLink(item, "customer")}
                            >
                                <span className="text-blue-400 underline">{t("link")}</span>
                            </button>
                        </div>
                    )}

                </div>
            </CollapseExtend>
        </div>
    );
})