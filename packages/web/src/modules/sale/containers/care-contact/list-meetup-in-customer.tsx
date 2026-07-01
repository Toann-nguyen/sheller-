import { Tabs } from "antd";
import classNames from "classnames";
import { StatusSortrOrderProcess } from "core-assets";
import { LIST_CARE_TYPE, ListMeetupContext, ListMeetupProvider, ManagementMeetupProvider, useCustomerDetailContext } from "core-modules";
import { observer } from 'mobx-react';
import { useState } from "react";
import { useTranslation } from "react-i18next";
import { ListScrollMeetup } from "../meetup/list-scroll-meetup";
import { SearchingMeetup } from "./meetup/seraching-meetup";

interface IProps {
}

export const ListMeetupInCustomer = observer(({ }: IProps) => {
    const [t, i18n, ready] = useTranslation('meet-up', { keyPrefix: 'list' });
    const [activeIndex, setActiveIndex] = useState<LIST_CARE_TYPE>(LIST_CARE_TYPE.TYPE_UPCOMING);
    const { detail } = useCustomerDetailContext();
    const dataSort = [
        {
            key: '-' + StatusSortrOrderProcess.created_at,
            label: t('created_at_new') || ''
        },
        {
            key: '+' + StatusSortrOrderProcess.created_at,
            label: t('created_at_old') || ''
        },
    ];
    const renderListMeetup = (key) => {
        return <ListMeetupProvider type={key} customerId={detail?.id}>
            <>
                <div className='w-full h-full flex flex-col'>
                    <SearchingMeetup
                        dataSort={dataSort}
                        context={ListMeetupContext}
                        customer={detail}
                    />
                    <ListScrollMeetup context={ListMeetupContext} />
                </div>
            </>
        </ListMeetupProvider>
    }

    let dataTab = [
        {
            key: LIST_CARE_TYPE.TYPE_UPCOMING,
            label: t("up_coming"),
        },
        {
            key: LIST_CARE_TYPE.TYPE_PASSED,
            label: t('completed'),
        },
        {
            key: LIST_CARE_TYPE.ALL,
            label: t('all'),
        }
    ]

    return (
        <div className="w-full h-[60vh] flex flex-col overflow-y-auto">
            <Tabs
                hideAdd
                style={{ minHeight: 0 }}
                tabBarStyle={{ marginBottom: 0, paddingInline: 0, paddingBottom: 0, height: 28 }}
                onChange={(index) => {
                    setActiveIndex(Number(index));
                }}
                renderTabBar={() =>
                    <div className="flex flex-row items-center">
                        {dataTab.map((item, index) =>
                            <button
                                key={String(item.key)}
                                className={classNames("flex flex-col justify-center  items-center ", { "border-b border-blue-600": item.key === activeIndex })}
                                onClick={(e) => {
                                    setActiveIndex(item.key)
                                    e.stopPropagation()
                                }}>
                                <div className={classNames(" space-y-3 px-3 py-2 flex flex-col justify-center  items-center  font-medium text-lmd", { "text-blue-600": item.key === activeIndex }, { "text-gray-500": item.key !== activeIndex })}>
                                    <span className="w-full  flex flex-col justify-center">{item.label}</span>
                                </div>
                            </button>
                        )}
                    </div>
                }
                activeKey={String(activeIndex)}
                moreIcon={false}
            >
                {dataTab.map((item, index) =>
                    <Tabs.TabPane tab={t('list')} key={String(item.key)}>
                        <ManagementMeetupProvider>
                            {renderListMeetup(item.key)}
                        </ManagementMeetupProvider>
                    </Tabs.TabPane>
                )}
            </Tabs>

        </div>
    );
})
