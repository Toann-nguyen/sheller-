import { mdiEarth, mdiEarthOff } from "@mdi/js";
import { Icon } from "@mdi/react";
import { Dropdown, Modal, Tabs, Tooltip } from "antd";
import classNames from "classnames";
import { GroupCodeKey, PermissionShortKey, checkPermission } from "core-common";
import { CHAT_STATE, ChatAccountStatus, CodeStatus, TypeConversationModel } from "core-model";
import { sChatSocketService } from "core-service";
import { observer } from "mobx-react";
import { useEffect, useState } from "react";
import { useTranslation } from "react-i18next";
import { ChatLoginContextProvider } from "src/context/chat/chat-login-context";
import { Colors } from "web-assets";
import { ButtonAdd, IconBase, Toast } from "web-components";
import { AddAccountModal } from "./add-account-modal/add-account-modal";
import "./add-account-modal/add-account-modal.css";
import { AddAccountZaloModal } from "./add-account-zalo-modal/add-account-zalo-modal";
export const AccountSetting = observer(() => {
    const [t, i18n, ready] = useTranslation("chat", { keyPrefix: "setting_chat" })
    const [addAccount, setAddAccount] = useState<"zalo" | "facebook" | "zalo_oa" | "facebook_page">();
    const [data, setData] = useState<any[]>([]);
    const getDataAccount = async () => {
        let param = {
            // type: "zalo,facebook",
            // is_online: true,
            sort: "created_at=DESC",
        }
        let res = await sChatSocketService.getAccount(param);
        if (res.status) {
            setData(res.data);
        }
    }

    useEffect(() => {
        if (sChatSocketService.state == CHAT_STATE.CONNECTED) {
            setAddAccount(undefined)
            getDataAccount()
        }
    }, [sChatSocketService.state])

    useEffect(() => {
        window.eventEmiter.on('refreshAccount', getDataAccount)
        return () => {
            window.eventEmiter.off('refreshAccount', getDataAccount)
        }
    }, [])

    const onLogout = async (id) => {
        let res = await sChatSocketService.logoutAccount({ account_id: id });
        getDataAccount();
    }

    useEffect(() => {
        if (ready && window.location.search)
            checkUrl();
    }, [window.location, ready])

    const checkUrl = () => {
        const queryParameters = new URLSearchParams(window.location.search);
        if (ready && queryParameters.get('code')) {
            let code: CodeStatus = Number(queryParameters.get('code'));
            if (code == CodeStatus.ZALO_SUCCESS) {
                Toast(t("connected_zalo_oa"), "success");
            }
            if (code == CodeStatus.FACEBOOK_PAGE_SUCCESS) {
                Toast(t("connected_facebook_page"), "success");
            }
            if (code == CodeStatus.ZALO_OFFICAL_ACCOUNT_IS_DISABLE) {
                Toast(t("account_oa_delete"), "error");
            }
            if (code == CodeStatus.ZALO_OFFICAL_ACCOUNT_NOT_EXIST) {
                Toast(t("account_oa_not_exist"), "error");
            }
            if (code == CodeStatus.ZALO_OFFICAL_ACCOUNT_NOT_VERIFIED) {
                Toast(t("account_oa_not_verify"), "error");
            }
            if (code == CodeStatus.ZALO_OFFICAL_ACCOUNT_NEED_TO_UPGRADE_OA_TIER) {
                Toast(t("account_oa_not_active"), "error");
            }
            if (code == CodeStatus.FACEBOOK_PAGE_ACCOUNT_NOT_GRANT_FULL_PERMISSION) {
                Toast(t("facebook_page_permission"), "error");
            }
        }
    }

    useEffect(() => {
        let urlRedirect = window.location.href;
        console.log('urlRedirect', urlRedirect)
        if (addAccount === "facebook_page") {
            sChatSocketService.loginFacebookPage({ url_redirect: urlRedirect }).then((res) => {
                if (res.status) {
                    window.open(res.data.url, '_self');
                }
            });
        }
        if (addAccount === "zalo_oa") {
            sChatSocketService.loginZaloOA({ url_redirect: urlRedirect }).then((res) => {
                if (res.status) {
                    window.open(res.data.url, '_self');
                }
            });
        }
    }, [addAccount])

    const onRemoveAccount = async (id) => {
        let res = await sChatSocketService.removeAccount({ account_id: id });
        getDataAccount();
    }

    const onAction = (key, account) => {
        if (key === 0) {
            onLogout(account.id)
        }
        if (key === 1) {
            setAddAccount(account.type)
        }
        if (key === 2) {
            onRemoveAccount(account.id);
        }
        if (key === 3) {
            Toast(t("send_sync_data"), "success");
            sChatSocketService.syncZalo({ account_id: account.id }).then((res) => {
            })
        }
    }
    const itemMenu = [
        {
            key: 3,
            label: t("sync_data"),
        },
        {
            key: 0,
            label: t("logout"),
        },
        {
            key: 1,
            label: t("login"),
        },
        {
            key: 2,
            label: t("remove_account"),
        },

    ]

    let dataStatus = [
        {
            type: ChatAccountStatus.CONNECT,
            title: t("connected"),
        },
        {
            type: ChatAccountStatus.ACCOUNT_DISCONNECT,
            title: t("disconnection"),
        },
        {
            type: ChatAccountStatus.ACCOUNT_TOKEN_EXPIRE,
            title: t("disconnection"),
        },
        {
            type: ChatAccountStatus.AGENT_DISCONNECT,
            title: t("disconnection"),
        },
        {
            type: ChatAccountStatus.ACCOUNT_RE_LOGING,
            title: t("disconnection"),
        },
        {
            type: ChatAccountStatus.USER_LOGOUT_ACCOUNT,
            title: t("account_logout"),
        },
        {
            type: ChatAccountStatus.ACCOUNT_BLOCK,
            title: t("block"),
        }
    ]

    const renderItem = (item, index) => {
        let itemMenuTemp: any = [];
        if (item.status == ChatAccountStatus.CONNECT) {
            itemMenuTemp = itemMenu.filter(x => x.key != 1);
        }
        if (item.status !== ChatAccountStatus.CONNECT) {
            itemMenuTemp = itemMenu.filter(x => x.key != 0);
        }
        if (item.status == ChatAccountStatus.ACCOUNT_BLOCK) {
            itemMenuTemp = itemMenu.filter(x => x.key != 0 && x.key != 1);
        }
        if (item.type !== "zalo") {
            itemMenuTemp = itemMenuTemp.filter(x => x.key != 3);
        }

        if (!item.is_connect) {
            itemMenuTemp = itemMenuTemp.filter(x => x.key != 3);
        }

        return <div key={index} className={classNames("cursor-pointer relative flex flex-row w-[313px] justify-start items-start space-x-2 shadow border p-3", { "bg-gray-200": !item.is_connect })}>
            <div className="relative flex-none">
                <img src={item.avatar} className={classNames("w-10 h-10 flex-none rounded-full ", { "grayscale": !item.is_connect })}
                />
                {item.is_active ?
                    <div className="absolute w-2.5 h-2.5 bg-green-300 flex-none rounded-full bottom-0 right-0 border border-white" />
                    :
                    <div className="absolute w-2.5 h-2.5 bg-red-400 flex-none rounded-full bottom-0 right-0 border border-white" />
                }
            </div>

            <div className="flex flex-col items-start w-full overflow-hidden">
                <div className="flex flex-row items-center space-x-1">
                    <span className="font-medium text-gray-900 w-full text-left truncate">{item.name} </span>
                    {item.type === "facebook_page" &&
                        <span className="font-medium text-blue-400">(Page)</span>
                    }
                    {item.type === "zalo_oa" &&
                        <span className="font-medium text-blue-400">(OA)</span>
                    }
                </div>
                <span className="text-gray-700 w-full text-left truncate">{item.username}</span>
                {item.remaining_quota &&
                    <div className="flex flex-row items-center text-lmd space-x-1">
                        <span className="text-gray-700">{t("count_message_active")}:</span>
                        <span className="text-blue-400">{item.remaining_quota}</span>
                    </div>
                }
            </div>
            <div className="flex flex-col justify-between h-full items-end">
                <div className="flex flex-row space-x-2 items-center">
                    {item.type === "facebook" || item.type === "facebook_page" ?
                        <IconBase icon="facebook-outline" color={Colors.blue[400]} size={20} />
                        :
                        <IconBase icon="zalo-outline" color={Colors.blue[400]} size={20} />
                    }
                    <Dropdown key={index} trigger={["click"]}
                        placement="bottomRight"
                        menu={{
                            items: itemMenuTemp,
                            onClick: (key) => onAction(Number(key.key), item),
                            style: { padding: 0, borderRadius: 0 }
                        }}
                        overlayStyle={{ borderRadius: 0 }}
                    >
                        <button>
                            <IconBase icon="more-2" color={Colors.gray[700]} size={16} className="" />
                        </button>
                    </Dropdown>
                </div>
                <Tooltip title={dataStatus.find(x => x.type === item.status)?.title}>
                    <Icon path={item.is_connect ? mdiEarth : mdiEarthOff} size={"16px"} color={item.is_connect ? Colors.green[400] : Colors.red[400]} />
                </Tooltip>
            </div>
        </div>
    }
    return <div>
        <div className="px-3 items-center flex h-[52px] justify-between">
            <span className="font-medium">{t("account")}</span>
            {checkPermission(GroupCodeKey.chat_account)?.find(x => x === PermissionShortKey.add) &&
                <ButtonAdd
                    template="ActionBlueOutline"
                    menus={[{
                        key: 0,
                        label: t("add_connect_facebook"),
                        onClick: () => { setAddAccount(TypeConversationModel.FACEBOOK) }
                    },
                    {
                        key: 1,
                        label: t("add_connect_zalo"),
                        onClick: () => { setAddAccount(TypeConversationModel.ZALO) }
                    },
                    {
                        key: 2,
                        label: t("add_zalo_oa"),
                        onClick: () => { setAddAccount(TypeConversationModel.ZALO_OA) }
                    },
                    {
                        key: 3,
                        label: t("add_facebook_page"),
                        onClick: () => { setAddAccount(TypeConversationModel.FACEBOOK_PAGE) }
                    },

                    ]}
                    iconLeft={"link-outline"}
                    label={t('add_connect_facebook') || ''}
                    onClick={() => { setAddAccount(TypeConversationModel.FACEBOOK) }}
                />
            }
        </div>
        <Tabs
            tabBarStyle={{ height: 32 }}
        >
            <Tabs.TabPane
                tab={<div className="w-40 flex justify-center">
                    <span>{t("all")}</span>
                </div>}
                key={0}
            >
                <div className="flex flex-row gap-3 flex-wrap px-3">
                    {data.map((item, index) => renderItem(item, index))}
                </div>
            </Tabs.TabPane>
            <Tabs.TabPane
                key={1}
                tab={<div className="w-40 flex justify-center">
                    <span>Facebook</span>
                </div>}
            >
                <div className="flex flex-row gap-3 flex-wrap px-3">
                    {data.filter(x => x.type == "facebook").map((item, index) => renderItem(item, index))}
                </div>
            </Tabs.TabPane>
            <Tabs.TabPane tab={<div className="w-40 flex justify-center">
                <span>Zalo</span>
            </div>}
                key={2}
            >
                <div className="flex flex-row gap-3 flex-wrap px-3">
                    {data.filter(x => x.type == "zalo").map((item, index) => renderItem(item, index))}
                </div>
            </Tabs.TabPane>
            <Tabs.TabPane tab={<div className="w-40 flex justify-center">
                <span>Zalo OA</span>
            </div>}
                key={3}
            >
                <div className="flex flex-row gap-3 flex-wrap px-3">
                    {data.filter(x => x.type == "zalo_oa").map((item, index) => renderItem(item, index))}
                </div>
            </Tabs.TabPane>
            <Tabs.TabPane tab={<div className="w-40 flex justify-center">
                <span>Facebook Page</span>
            </div>}
                key={4}
            >
                <div className="flex flex-row gap-3 flex-wrap px-3">
                    {data.filter(x => x.type == "facebook_page").map((item, index) => renderItem(item, index))}
                </div>
            </Tabs.TabPane>
        </Tabs>
        {addAccount == "facebook" &&
            <Modal
                open={!!addAccount} footer={null} closable={false}
                className="add-account-modal"
            >
                <ChatLoginContextProvider type="facebook">
                    <AddAccountModal close={() => setAddAccount(undefined)} />
                </ChatLoginContextProvider>
            </Modal>
        }

        {addAccount == "zalo" &&
            <Modal
                open={!!addAccount} footer={null} closable={false}
                className="add-account-modal"
            >
                <ChatLoginContextProvider type="zalo">
                    <AddAccountZaloModal close={() => setAddAccount(undefined)} />
                </ChatLoginContextProvider>
            </Modal>
        }
    </div>
})
