import { Tabs } from "antd";
import classNames from "classnames";
import { LIST_CARE_TYPE, ManagementMeetupProvider, useManagementMeetupContext } from "core-modules";
import { observer } from "mobx-react";
import { useState } from "react";
import { useTranslation } from "react-i18next";
import { ListMeetup } from "../containers/meetup/list-meetup";
import { MeetupHeaderContainer } from "../containers/meetup/meetup-header";

export const MeetupScreen = observer(() => {

    return (
        <ManagementMeetupProvider>
            <ListData />
        </ManagementMeetupProvider>

    )
})

const ListData = observer(() => {
    const { isAdd } = useManagementMeetupContext()
    const [t, i18n, ready] = useTranslation('meet-up', { keyPrefix: 'list' });
    const [activeIndex, setActiveIndex] = useState<LIST_CARE_TYPE>(LIST_CARE_TYPE.ALL)
    const dataTab = [
        {
            id: LIST_CARE_TYPE.TYPE_UPCOMING,
            name: t('upcoming'),
        },
        {
            id: LIST_CARE_TYPE.TYPE_PASSED,
            name: t("passed"),
        },
        {
            id: LIST_CARE_TYPE.ALL,
            name: t("all"),
        },
    ]

    const renderTab = (key: LIST_CARE_TYPE) => {
        return <ListMeetup type={key} activeIndex={activeIndex} />
    }

    return (
        <div className={classNames("w-full h-full flex flex-col", {
            "overflow-y-auto": isAdd
        })}>
            <MeetupHeaderContainer />
            <div className="w-full h-full flex flex-col min-h-0">
                <Tabs
                    hideAdd
                    tabBarStyle={{ marginBottom: 0, paddingInline: 8, paddingBottom: 0, height: 28 }}
                    onChange={(index) => setActiveIndex(Number(index))}
                    tabBarGutter={0}
                >
                    {dataTab.map((item, index) =>
                        <Tabs.TabPane
                            tab={
                                <div className={classNames('flex flex-row items-center space-x-1 px-4 ', { "border-b-1 rounded border-blue-600": activeIndex === item.id })}>
                                    <span className={classNames('font-normal', { "text-blue-600": activeIndex === item.id })}>{item.name}</span>
                                </div>
                            }
                            key={String(item.id)}
                        >
                            {renderTab(item.id)}
                        </Tabs.TabPane>
                    )}
                </Tabs>
            </div>
        </div>
    );
})