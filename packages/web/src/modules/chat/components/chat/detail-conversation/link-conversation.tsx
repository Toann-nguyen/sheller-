import { Modal, Tabs } from "antd";
import classNames from "classnames";
import { ListContactProvider, ListCustomerProvider } from "core-modules";
import { observer } from "mobx-react";
import { useEffect, useMemo, useState } from "react";
import { useTranslation } from "react-i18next";
import { useManagerChatContext } from "src/context/chat/manager-chat-context";
import { hideLoading, showLoading } from "web-common";
import { ButtonAdd, IconBase, Toast } from "web-components";
const { confirm } = Modal;

export const LinkConversation = observer(() => {
    const [t] = useTranslation("chat");
    const [activeIndex, setActiveIndex] = useState(0);
    const dataTab = [
        {
            id: 0,
            name: t("contact"),
        },
        {
            id: 1,
            name: t("customer"),
        }
    ]

    const renderTab = (id: number) => {
        if (id === 0) {
            return <ContactList />
        }
        if (id === 1) {
            return <CustomerList />
        }
        return null;
    }
    return (
        <div>
            <div className="flex flex-col">
                <div className="px-3 flex flex-col py-2">
                    <span className="font-medium">{t("link_contact_customer")}</span>
                    <span className="text-lxs text-gray-500">{t("info_link_contact")}</span>
                </div>
                <div className="px-3 flex flex-col py-2">
                    <span className="font-medium">{t("or_search_contact_customer")}</span>
                </div>
            </div>
            <Tabs
                hideAdd
                style={{ minHeight: 0 }}
                tabBarStyle={{ marginBottom: 0, paddingInline: 8, paddingBottom: 0, height: 32 }}
                onChange={(index) => {
                    setActiveIndex(Number(index));
                }}
                moreIcon={false}
                tabBarGutter={0}
            >
                {dataTab.map((item, index) =>
                    <Tabs.TabPane
                        tab={
                            <div className='flex flex-row items-center justify-center w-[200px]'>
                                <span className={classNames('', { "text-blue-600": activeIndex === item.id })}>{item.name}</span>
                            </div>
                        }
                        key={String(item.id)}
                    >
                        {renderTab(item.id)}
                    </Tabs.TabPane>
                )}
            </Tabs>
        </div>
    );
})


const ContactList = observer(() => {
    const [t] = useTranslation("chat");
    const [labelAction, setAction] = useState<string>("add_contact");
    const { onUpdateContact } = useManagerChatContext();
    const { onAddNewContact, onAddNewCustomer } = useManagerChatContext();
    const [keyword, setKeyword] = useState<string>();
    let provider = useMemo(() => {
        let p = new ListContactProvider();
        return p;
    }, [])

    useEffect(() => {
        if (keyword) {
            provider.setFilter({ query: keyword })
            provider.refreshData();
        } else {
            provider.clear();
        }

    }, [keyword])

    const onLink = (item) => {
        confirm({
            title: t("confirm_link"),
            content: t("content_link_contact"),
            async onOk() {
                console.log('OK');
                showLoading();
                await onUpdateContact(item)
                hideLoading();
            },
            onCancel() {
                console.log('Cancel');
            },
        });
    }

    const onCreateCustomer = async () => {
        showLoading();
        let res = await onAddNewCustomer();
        hideLoading();
        if (res.Status) {
            Toast(t("add_customer_success"), "success");
        } else {
            Toast(res.Message, "error");
        }
    }

    const onCreateContact = async () => {
        showLoading();
        let res = await onAddNewContact();
        hideLoading();
        if (res.Status) {
            Toast(t("add_contact_success"), "success");
        } else {
            Toast(res.Message, "error");
        }
    }

    return <div className="p-3">
        <div className="flex flex-row items-center justify-between space-x-2">
            <div className={"border border-gray-100 px-3 h-9 w-full flex items-center rounded space-x-2"}>
                <IconBase icon="search-outline" size={"16px"} />
                <input className="w-full text-md bg-transparent outline-none border-0"
                    placeholder={t("search")!}
                    onChange={(e) => setKeyword(e.target.value)}
                />
            </div>
            <div className="flex-none">
                <ButtonAdd
                    selectedKeys={labelAction}
                    menus={[
                        {
                            key: 'add_contact',
                            label: t('add_contact'),
                            onClick: () => {
                                setAction("add_contact")
                            }
                        },
                        {
                            key: 'add_customer',
                            label: t('add_customer'),
                            onClick: () => {
                                setAction("add_customer")
                            }
                        },
                    ]}
                    iconLeft={"add-outline"}
                    label={t(labelAction)!}
                    template='ActionBlueOutline'
                    onClick={(value) => {
                        if (labelAction === "add_contact") {
                            onCreateContact()
                        }
                        if (labelAction === "add_customer") {
                            onCreateCustomer()
                        }
                    }}
                />
            </div>
        </div>

        <div className="max-h-[250px] flex flex-col overflow-y-auto">
            {provider.data.map((item, index) =>
                <div key={index} className="py-2 border-b group flex flex-row justify-between items-center">
                    <span>{item.fullname}</span>
                    <button className="group-hover:visible invisible "
                        onClick={() => onLink(item)}
                    >
                        <span className="text-blue-400 underline">{t("link")}</span>
                    </button>
                </div>
            )}
        </div>

    </div>
})

const CustomerList = observer(() => {
    const [t] = useTranslation("chat");
    const { onUpdateCustomer } = useManagerChatContext();
    const [labelAction, setAction] = useState<string>("add_customer");
    const { data, onAddNewContact, onAddNewCustomer } = useManagerChatContext();
    const [keyword, setKeyword] = useState<string>();
    let provider = useMemo(() => {
        let p = new ListCustomerProvider();
        return p;
    }, [])

    useEffect(() => {
        if (keyword) {
            provider.setFilter({ query: keyword })
            provider.refreshData();
        } else {
            provider.clear();
        }
    }, [keyword])

    const onLink = (item) => {


        confirm({
            title: t("confirm_link"),
            content: t("content_link_contact"),
            async onOk() {
                showLoading();
                await onUpdateCustomer(item)
                hideLoading();
            },
            onCancel() {
                console.log('Cancel');
            },
        });
    }

    const onCreateCustomer = async () => {
        showLoading();
        let res = await onAddNewCustomer();
        hideLoading();
        if (!res) {
            Toast("Có lỗi xảy ra. Vui lòng thử lại sau", "error");
        }
    }

    const onCreateContact = async () => {
        showLoading();
        let res = await onAddNewContact();
        hideLoading();
        if (!res) {
            Toast("Có lỗi xảy ra. Vui lòng thử lại sau", "error");
        }
    }

    return <div className="p-3">
        <div className="flex flex-row items-center justify-between space-x-2">
            <div className={"border border-gray-100 px-3 h-9 w-full flex items-center rounded space-x-2"}>
                <IconBase icon="search-outline" size={"16px"} />
                <input className="w-full text-md bg-transparent outline-none border-0"
                    placeholder={t("search")!}
                    onChange={(e) => setKeyword(e.target.value)}
                />
            </div>
            <div className="flex-none">
                <ButtonAdd
                    selectedKeys={labelAction}
                    menus={[
                        {
                            key: 'add_contact',
                            label: t('add_contact'),
                            onClick: () => {
                                onAddNewContact();
                            }
                        },
                        {
                            key: 'add_customer',
                            label: t('add_customer'),
                            onClick: () => {
                                onAddNewCustomer();
                            }
                        },
                    ]}
                    iconLeft={"add-outline"}
                    label={t(labelAction)!}
                    template='ActionBlueOutline'
                    onClick={(value) => {
                        if (labelAction === "add_contact") {
                            onCreateContact()
                        }
                        if (labelAction === "add_customer") {
                            onCreateCustomer()
                        }
                    }}
                />
            </div>
        </div>
        <div className="max-h-[250px] flex flex-col overflow-y-auto">
            {provider.data.map((item, index) =>
                <div key={index} className="py-2 border-b group flex flex-row justify-between items-center">
                    <span>{item.fullname}</span>
                    <button className="group-hover:visible invisible "
                        onClick={() => onLink(item)}
                    >
                        <span className="text-blue-400 underline">{t("link")}</span>
                    </button>
                </div>
            )}
        </div>
    </div>
})