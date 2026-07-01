import { Tabs } from "antd";
import classNames from "classnames";
import { StatusAssign } from "core-assets";
import { GroupCodeKey, PermissionShortKey, checkPermission, formatDateString } from "core-common";
import { OBJECT_TYPE_NOTE } from "core-model";
import { useContactDetailContext, useHookContacts } from "core-modules";
import { observer } from "mobx-react";
import { startTransition, useEffect, useMemo, useRef } from "react";
import { useTranslation } from "react-i18next";
import { Colors } from "web-assets";
import { IconBase } from "web-components";
import { CallContactContainer } from "../../containers/care-contact/call-contact/call-contact-container";
import { CreateOrderTab } from "../../containers/care-contact/create-orders/create-order-tab";
import { EmailContactContainer } from "../../containers/care-contact/email-contact-container";
import { ListMeetupInContact } from "../../containers/care-contact/list-meetup-in-contact";
import { Orders } from "../../containers/care-contact/orders/orders";
import { Payments } from "../../containers/care-contact/payments/payments";
import { SocialContactContainer } from "../../containers/care-contact/social-contact-container";
import { TestContact } from "../../containers/care-contact/test-contact";
import { NoteContainer } from "../../containers/detail-contact/tab-note-container/note-container";
import { ChatContainer } from "./chat-container";


interface IProps {
    setActiveTab: (value) => void;
    activeTab: string;
}

export const TabCareContact = observer(({ setActiveTab, activeTab }: IProps) => {
    const [t, i18n, ready] = useTranslation('contact', { keyPrefix: 'detail_contact' });
    const { detail, activeIndex, type } = useContactDetailContext();
    let contactContext = useHookContacts();
    const divRef = useRef<HTMLDivElement>(null)

    const dataTab = [
        {
            id: 1,
            icon: 'call-outline',
            size: '16',
            name: t('call_vn'),
        },
        {
            id: 2,
            icon: 'mail-outline',
            size: '16',
            name: t('email'),
        },
        // {
        //     id: 3,
        //     icon: 'sms-outline',
        //     size: '16',
        //     name: t('sms'),
        // },
        {
            id: 4,
            icon: 'social-outline',
            size: '16',
            name: t('short_social'),
        },
        {
            id: 5,
            icon: 'cart-outline',
            size: '16',
            name: t('cart'),
        },
        {
            id: 9,
            icon: 'mesage',
            size: '16',
            name: t('chat'),
        },
        {
            id: 6,
            icon: 'bill-outline',
            size: '16',
            name: t('order'),
        },
        {
            id: 7,
            icon: 'card-outline',
            size: '16',
            name: t('payment'),
        },
        // {
        //     id: 8,
        //     icon: 'test-outline',
        //     size: '16',
        //     name: t('test'),
        // },
        {
            id: 10,
            icon: 'takecare-outline',
            size: '16',
            name: t('care_offline'),
        },
        {
            id: 11,
            icon: 'note-outline',
            size: '16',
            name: t('note'),
        }
    ]

    const dataTabHeader = useMemo(() => {
        return dataTab.filter(el => el.id !== 5)
    }, [dataTab])

    const renderObjectType = () => {
        if (type === "CUSTOMER") {
            return OBJECT_TYPE_NOTE.CUSTOMER
        }
        if (type === "CONTACT") {
            return OBJECT_TYPE_NOTE.LEAD
        }
        return OBJECT_TYPE_NOTE.LEAD
    }

    const renderPermissionNotFound = () => {
        return (
            <div className="flex flex-row items-center space-x-1 h-40 justify-center">
                <IconBase icon='permission' size={12} color={Colors.gray[500]} />
                <span className="text-gray-500">{t('permission_not_found')}</span>
            </div>
        )
    }

    const renderTab = (id) => {
        switch (id) {
            case 1:
                if (checkPermission(GroupCodeKey.care)?.find(x => x === PermissionShortKey.add))
                    return <CallContactContainer />;
                else
                    return renderPermissionNotFound();
            case 2:
                if (checkPermission(GroupCodeKey.care)?.find(x => x === PermissionShortKey.add))
                    return <EmailContactContainer />;
                else
                    return renderPermissionNotFound();
            case 3:
                return renderPermissionNotFound();
            case 4:
                if (checkPermission(GroupCodeKey.care)?.find(x => x === PermissionShortKey.add))
                    return <SocialContactContainer />;
                else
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
            case 8:
                if (checkPermission(GroupCodeKey.bookingtest)?.find(x => x === PermissionShortKey.list))
                    return <TestContact />;
                else
                    return renderPermissionNotFound();
            case 9:
                return <ChatContainer />;

            case 10:
                return <ListMeetupInContact />;
            case 11:
                return <NoteContainer object_type={renderObjectType()} id={detail?.id} />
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
        if (contactContext?.activeActionCare)
            if (String(contactContext?.activeActionCare?.id) === String(detail?.id)) {
                startTransition(() => {
                    if (contactContext?.activeActionCare?.action === "call") {
                        setActiveTab("1")
                    }
                    if (contactContext?.activeActionCare?.action === "email") {
                        setActiveTab("2")
                    }
                    if (contactContext?.activeActionCare?.action === "cart") {
                        setActiveTab("5")
                    }
                })
            }

    }, [detail, contactContext?.activeActionCare?.action, contactContext?.activeActionCare?.id])
    return (
        <div className="w-full"
            ref={divRef}
        >
            <div className="w-full h-[32px] flex flex-none items-center px-3 border-b border-gray-200 space-x-1">
                <IconBase icon="takecare-outline" size={20} color={Colors.blue[600]} />
                <span className="flex-none text-llg font-medium text-blue-600 ">{t('take_care')}</span>
                <div className="w-full flex flex-row justify-between space-x-16 items-center px-3 pt-3 pb-3 text-gray-500 text-lmd">
                    <div>
                        {detail?.latest_care_at &&
                            <div className='flex flex-row items-center space-x-1'>
                                <IconBase icon='lastupdate-outline' size={12} color={Colors.gray[500]} />
                                <span className='font-normal  text-gray-500'>{t('last_time')}: {formatDateString(detail?.latest_care_at)}</span>
                            </div>
                        }
                    </div>
                    <div className='flex flex-row items-center space-x-1'>
                        {detail?.care_by?.fullname && detail.state == StatusAssign.STATE_WAITING_CARE &&
                            <>
                                <IconBase icon='takecare-outline' size={12} color={Colors.gray[500]} />
                                <span className='font-normal'>{detail?.care_by?.fullname}</span>
                            </>
                        }
                        {detail?.call_count?.total != 0 &&
                            <>
                                <IconBase icon='call-outline' size={12} color={Colors.gray[500]} />
                                <span className="font-normal">
                                    <span className=' text-blue-600'>{detail?.call_count?.success}/</span>
                                    <span className=''>{detail?.call_count?.total}</span>
                                </span>
                            </>
                        }
                        {detail?.email_count?.total != 0 &&
                            <>
                                <IconBase icon='mail-outline' size={12} color={Colors.gray[500]} />
                                <span className="font-normal">
                                    <span className=' text-blue-600'>{detail?.email_count?.success}/</span>
                                    <span className=''>{detail?.email_count?.total}</span>
                                </span>
                            </>
                        }
                    </div>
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
                                className={classNames('flex flex-row flex-none  items-center w-[15%] justify-center h-[44px] space-x-2 px-3 py-0 border-l border-b border-gray-100  ',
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
                                    className={classNames(' flex flex-row px-3 items-center space-x-2 text-gray-500', { "border-b-1 rounded border-blue-600": activeTab === String(item.id) })}>
                                    <IconBase icon={item.icon} size={16} color={activeTab === String(item.id) ? Colors.blue[600] : Colors.gray[500]} />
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