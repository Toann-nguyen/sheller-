import { Tabs } from "antd";
import classNames from "classnames";
import { GroupCodeKey, PermissionShortKey, checkPermission, formatDateString } from "core-common";
import { OBJECT_TYPE_NOTE } from "core-model";
import { useContactDetailContext, useHookCustomer } from "core-modules";
import { observer } from "mobx-react";
import { startTransition, useEffect, useMemo, useRef } from "react";
import { useTranslation } from "react-i18next";
import { CreateOrderTab } from "src/modules/sale/containers/care-contact/create-orders/create-order-tab";
import { ListMeetupInCustomer } from "src/modules/sale/containers/care-contact/list-meetup-in-customer";
import { NoteContainer } from "src/modules/sale/containers/detail-contact/tab-note-container/note-container";
import { Colors } from "web-assets";
import { IconBase } from "web-components";
import { Orders } from "../orders/orders";
import { Payments } from "../payments/payments";
import { CallCustomerContainer } from "./call-customer/call-customer-container";
import { ChatContainer } from "./chat-container";


interface IProps {
    setActiveTab: (value) => void;
    activeTab: string;
}

export const TabCareCustomer = observer(({ setActiveTab, activeTab }: IProps) => {
    const [t, i18n, ready] = useTranslation('contact', { keyPrefix: 'detail_contact' });
    const { detail, activeIndex, } = useContactDetailContext();
    let customerContext = useHookCustomer()
    const divRef = useRef<HTMLDivElement>(null)
    const dataTab = [
        {
            id: 1,
            icon: 'call-outline',
            size: '12',
            name: t('call'),
        },
        {
            id: 2,
            icon: 'mail-outline',
            size: '12',
            name: t('email'),
        },
        {
            id: 3,
            icon: 'sms-outline',
            size: '12',
            name: t('sms'),
        },
        {
            id: 4,
            icon: 'social-outline',
            size: '12',
            name: t('short_social'),
        },
        {
            id: 9,
            icon: 'mesage',
            size: '12',
            name: t('chat'),
        },
        {
            id: 5,
            icon: 'cart-outline',
            size: '12',
            name: t('cart'),
        },
        {
            id: 6,
            icon: 'bill-outline',
            size: '12',
            name: t('order'),
        },
        {
            id: 7,
            icon: 'card-outline',
            size: '12',
            name: t('payment'),
        },
        {
            id: 10,
            icon: 'takecare-outline',
            size: '12',
            name: t('care_offline'),
        },
        {
            id: 11,
            icon: 'note-outline',
            size: '14',
            name: t('note'),
        }
    ]

    const renderPermissionNotFound = () => {
        return (
            <div className="flex flex-row items-center space-x-1 h-40 justify-center">
                <IconBase icon='permission' size={12} color={Colors.gray[500]} />
                <span className="text-gray-500">{t('permission_not_found')}</span>
            </div>
        )
    }

    const dataTabHeader = useMemo(() => {
        return dataTab.filter(el => el.id !== 5)
    }, [dataTab])

    const renderTab = (id) => {
        switch (id) {
            case 1:
                if (checkPermission(GroupCodeKey.care)?.find(x => x === PermissionShortKey.add))
                    return <CallCustomerContainer />;
                else
                    return renderPermissionNotFound();
            case 2:
                return renderPermissionNotFound();
            case 3:
                return renderPermissionNotFound();
            case 4:
                return renderPermissionNotFound();
            case 5:
                if (checkPermission(GroupCodeKey.order)?.find(x => x === PermissionShortKey.add || x === PermissionShortKey.createV2))
                    return <CreateOrderTab />;
                else
                    return renderPermissionNotFound();
            case 6:
                if (checkPermission(GroupCodeKey.order)?.find(x => x === PermissionShortKey.list || x === PermissionShortKey.listV2))
                    return <Orders />;
                else
                    return renderPermissionNotFound();
            case 7:
                if (checkPermission(GroupCodeKey.bill)?.find(x => x === PermissionShortKey.list))
                    return <Payments />;
                else
                    return renderPermissionNotFound();
            case 9:
                if (checkPermission(GroupCodeKey.chat_socket)?.find(x => x === PermissionShortKey.add))
                    return <ChatContainer />;
                else
                    return renderPermissionNotFound();
            case 10:
                return <ListMeetupInCustomer />;
            case 11:
                return <NoteContainer object_type={OBJECT_TYPE_NOTE.CUSTOMER} id={detail?.id} />
            default:
                return null;
        }
    };

    useEffect(() => {

        if (activeIndex === "3") {
            startTransition(() => {
                setTimeout(() => {
                    divRef.current?.scrollIntoView({ block: 'start', behavior: 'smooth' });
                }, 200)
            })
        }

    }, [activeIndex])

    useEffect(() => {
        if (customerContext?.activeActionCare) {
            if (String(customerContext?.activeActionCare?.id) === String(detail?.id)) {
                startTransition(() => {
                    if (customerContext?.activeActionCare?.action === "call") {
                        setActiveTab("1")
                    }
                    if (customerContext?.activeActionCare?.action === "email") {
                        setActiveTab("2")
                    }
                    if (customerContext?.activeActionCare?.action === "cart") {
                        setActiveTab("5")
                    }
                })
            }
        }
    }, [detail, customerContext?.activeActionCare?.action, customerContext?.activeActionCare?.id])

    return (
        <div className="w-full"
            ref={divRef}
        >
            <div className="w-full h-[32px] flex flex-none items-center px-3 border-b border-gray-200 space-x-1">
                <IconBase icon="takecare-outline" size={20} color={Colors.blue[600]} />
                <span className="flex-none text-llg font-medium text-blue-600 ">{t('take_care')}</span>
                <div className="w-full flex flex-row justify-between space-x-16 items-center px-3 pt-3 pb-3 text-gray-500 text-sm">
                    {detail?.latest_care_at &&
                        <div className='flex flex-row items-center space-x-1'>
                            <IconBase icon='lastupdate-outline' size={12} color={Colors.gray[500]} />
                            <span className='font-normal  text-gray-500'>{t('last_time')}: {formatDateString(detail?.latest_care_at)}</span>
                        </div>
                    }
                </div>
            </div>
            <div className="w-full">
                <Tabs
                    hideAdd
                    tabBarStyle={{ marginBottom: 0, paddingInline: 8, paddingBottom: 0, height: 44 }}
                    activeKey={String(activeTab)}
                    onChange={(activeKey) => {
                        startTransition(() => {
                            setActiveTab(activeKey)
                        })
                    }}
                    tabBarGutter={0}
                    moreIcon={<IconBase icon='more' size={16} />}
                    renderTabBar={(props, DefaultTabBar) =>
                        <div className="relative flex flex-row items-center w-full ">
                            <DefaultTabBar {...props} className="w-[85%]" style={{ height: 44, padding: 0, margin: 0 }} />
                            <button
                                onClick={() => { setActiveTab(String(5)) }}
                                className={classNames('flex flex-row flex-none  items-center w-[15%] justify-center h-[44px] space-x-1 px-3  py-0 border-l border-b border-gray-100  ',
                                    { "text-blue-600 font-medium border-b border-blue-600": activeTab === String(5) },
                                    { "text-gray-700": activeTab !== String(5) }
                                )}>
                                <IconBase icon={"cart-outline"} size={16} color={"currentColor"} />
                                <span className='font-normal text-llg '>{t("cart")}</span>
                            </button>
                        </div>

                    }
                    className="tabsContainerDefault"
                >
                    {dataTabHeader.map((item, index) =>
                        <Tabs.TabPane
                            tab={
                                <div style={{ height: 44, }}
                                    className={classNames(' flex flex-row px-3 items-center space-x-1 text-gray-500', { "border-b-1 rounded border-blue-600": activeTab === String(item.id) })}>
                                    <IconBase icon={item.icon} size={item.size} color={activeTab === String(item.id) ? Colors.blue[600] : Colors.gray[500]} />
                                    <span className={classNames('font-normal text-llg', { "text-blue-600": activeTab === String(item.id) })}>{item.name}</span>
                                </div>
                            }
                            key={String(item.id)}
                        >
                            {renderTab(item.id)}
                        </Tabs.TabPane>
                    )}
                    {activeTab === "5" &&
                        <Tabs.TabPane
                            key={String(activeTab)}
                        >
                            {renderTab(Number(activeTab))}
                        </Tabs.TabPane>
                    }
                </Tabs>
            </div>
        </div>
    );
})