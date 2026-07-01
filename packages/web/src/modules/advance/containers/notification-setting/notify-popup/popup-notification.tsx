import { Dropdown, Tabs } from "antd";
import classNames from "classnames";
import { NOTIFICATION_STATUS, NOTIFICATION_TYPE, NotificationModel } from "core-model";
import { NotificationProvider, NotificationUseCase } from "core-modules";
import { NotificationAAPI } from "core-server";
import { observer, useLocalObservable } from "mobx-react";
import { useEffect, useState } from "react";
import { useTranslation } from "react-i18next";
import { useNavigate } from "react-router-dom";
import { Colors } from "web-assets";
import { ButtonIcon, IconBase, Toast } from "web-components";
import { ListNotify } from "./list-notifies";

export const PopupNotification = observer(() => {
    const [isOpenNoti, setOpenNoti] = useState(false);

    const callNotification = async () => {
        let param: any = {
            // "sort": "-created_at",
            // "status": NOTIFICATION_STATUS.UNREAD,
        }
        try {
            let uc = new NotificationUseCase()
            let res = await uc.fetchInternal(param, 1, 60)
            if (res.list && res.list.length > 0) {
                menu.setData(res.list)
            }
        } catch (error) {
            console.warn("error", error)
        }
    }

    useEffect(() => {
        let timer1 = setTimeout(() => {
            callNotification()
        }, 5000);
        return () => {
            clearTimeout(timer1);
        };
    }, []);

    const menu = useLocalObservable(() => ({
        total: 0,
        isReadAll: false,
        data: [] as NotificationModel[],
        isRefresh: false,

        get totalUnread() {
            return this.data.filter((el) => el.status == NOTIFICATION_STATUS.UNREAD).length
        },
        setData(value: any[]) {
            this.data = value
        },
        setIsReadAll(value: boolean) {
            this.isReadAll = value
        },
        setRefresh(value: boolean) {
            this.isRefresh = value
        }
    }));

    return (
        <Dropdown
            trigger={["click"]}
            // placement="bottomCenter"
            open={isOpenNoti}
            onOpenChange={(value) => setOpenNoti(value)}
            dropdownRender={()=><List menu={menu} onClose={() => setOpenNoti(false)}
            />}
            arrow
        >
            <div className="py-1">
                <button className='w-8 h-8 flex justify-center items-center relative'
                    onClick={() => setOpenNoti(!isOpenNoti)}
                >
                    <IconBase size={20} icon='notification-outline' color={Colors.gray[900]} />
                    {menu.totalUnread > 0 &&
                        <div className="top-0 right-0 h-4 w-4 absolute bg-red-400 rounded-full flex justify-center items-center">
                            <span className="text-sm text-white">{menu.totalUnread}</span>
                        </div>
                    }
                </button>
            </div>
        </Dropdown>
    )
})

interface IProps {
    menu: any;
    onClose: () => void;
}
const List = observer(({ onClose, menu }: IProps) => {
    const [t] = useTranslation("notification");
    const navigate = useNavigate();
    const [activeIndex, setActiveIndex] = useState(0);

    const onNaviToNotifyPage = () => {
        navigate("/notification")
        onClose()
    }

    const dataTab = [
        {
            id: 0,
            name: t("system"),
            type: NOTIFICATION_TYPE.SYSTEM,
        },
        {
            id: 1,
            name: t("ores_update"),
            type: NOTIFICATION_TYPE.ORESS_UPDATE,
        },
    ]

    const handleUpdateAllRead = async () => {
        try {
            let param = {
                "is_read_all": 0,
                "status": NOTIFICATION_STATUS.READ,
                "ids": menu.data.map((item) => item.id)
            }
            let resApi = await NotificationAAPI.updateNotification(param)
            if (resApi.Status) {
                Toast(resApi.Message || "", "success")
                window.eventEmiter.emit('reloadNotification');
                window.eventEmiter.emit('resfheshPopupNotification');
            } else {
                Toast(resApi.Message || "", "error")
            }
        } catch (error) {
            console.warn("error", error)
        }
    }

    const dataMoreOptino = [
        {
            key: "1",
            label: t("mark_all_read"),
            icon: "done-outline",
        },
    ]

    const handleChangeMoreOption = (key: string) => {
        if (key === "1") {
            handleUpdateAllRead()
        }
        if (key === "2") {
            navigate("/advance/general_setting/notification_setting")
        }
    }


    const renderTab = (typeNotify: NOTIFICATION_TYPE) => {
        if (typeNotify === NOTIFICATION_TYPE.SYSTEM) {
            return (
                <NotificationProvider type={typeNotify}>
                    <ListNotify setData={menu.setData} isRefresh={menu.isRefresh} onNavigation={() => { }} />
                </NotificationProvider>
            )
        }
        if (typeNotify === NOTIFICATION_TYPE.ORESS_UPDATE) {
            return <div></div>
        }
        return null
    }

    const dropdownRender = () => {
        return (
            <div className="bg-white py-2 shadow-md rounded-md border border-gray-100" >
                {dataMoreOptino.map((item) => {
                        return (
                            <div
                                key={item?.key}
                                className="hover:bg-blue-50 cursor-pointer p-2 flex flex-row items-center space-x-1"
                                onClick={() => {
                                    handleChangeMoreOption(item.key)
                                }}
                            >
                                <IconBase icon={item.icon} size={20} color={Colors.gray[900]} />
                                <span>{item?.label}</span>
                            </div>
                        )
                    })
                }
            </div >
        )
    }

    return <div className="w-[340px] h-[70vh] flex flex-col bg-white" >
        <div className="flex flex-row space-x-2 items-center justify-between p-2 border">
            <span className="text-lg font-medium">{t("notification")} ({menu.data.filter((el) => el.status == NOTIFICATION_STATUS.UNREAD).length})</span>
            <Dropdown
                trigger={['click']}
                dropdownRender={() => dropdownRender()}
            >
                <ButtonIcon
                    size="small"
                    icon="more"
                />
            </Dropdown>
        </div>
        <div className="w-full h-full overflow-y-auto border-x border-b flex flex-col " style={{ minHeight: 0 }}>
            <Tabs
                hideAdd
                style={{ minHeight: 0 }}
                tabBarStyle={{ marginBottom: 0, paddingInline: 0, paddingBottom: 0, height: 32 }}
                onChange={(index) => {
                    setActiveIndex(Number(index));
                }}
                moreIcon={false}
                tabBarGutter={0}
            >
                {dataTab.map((item, index) =>
                    <Tabs.TabPane
                        tab={
                            <div className='flex flex-row items-center justify-center overflow-hidden w-[169px]'>
                                <span className={classNames('', { "text-blue-600": activeIndex === item.id })}>{item.name}</span>
                            </div>
                        }
                        key={String(item.id)}
                    >
                        {renderTab(item.type as any)}
                    </Tabs.TabPane>
                )}
            </Tabs>
        </div>
        <button className="h-[50px] flex-none border-x border-b w-full"
            onClick={onNaviToNotifyPage}
        >
            <span className="font-medium text-blue-600">{t("all_notify")}</span>
        </button>
    </div >
})
