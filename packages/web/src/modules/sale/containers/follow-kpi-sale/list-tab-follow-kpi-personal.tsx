import { Tabs } from 'antd';
import classNames from 'classnames';
import { FollowKPISaleContextProvider } from 'core-modules';
import { observer } from "mobx-react";
import { useState } from 'react';
import { useTranslation } from 'react-i18next';
import { ListItemPersonalFollowKPI } from './list-follow-kpi-personal/list-item-personal-follow-kpi';

export const ListTabFollowKPIPersonal = observer(() => {
    const [t] = useTranslation("kpi", { keyPrefix: "follow_kpi" });
    const [activeIndex, setActiveIndex] = useState(1);

    return (
        <div className='w-full h-full'>
            <Tabs
                tabBarStyle={{ marginBottom: 0, paddingInline: 0, paddingBottom: 0, height: 28 }}
                onChange={(index) => setActiveIndex(Number(index))}
                tabBarGutter={0}
                activeKey={String(activeIndex)}
            >
                <Tabs.TabPane
                    tab={
                        <div className={classNames('flex flex-row items-center space-x-1 px-4 ', { "border-b-1 border-blue-600": activeIndex === 1 })}>
                            <span className={classNames('font-normal', { "text-blue-600": activeIndex === 1 })}>{t("weekly")}</span>
                        </div>
                    }
                    key="1">
                    <FollowKPISaleContextProvider type="personal" frequency={1}>
                        <ListItemPersonalFollowKPI frequency={1} />
                    </FollowKPISaleContextProvider>
                </Tabs.TabPane>
                <Tabs.TabPane
                    tab={
                        <div className={classNames('flex flex-row items-center space-x-1 px-4 ', { "border-b-1 border-blue-600": activeIndex === 2 })}>
                            <span className={classNames('font-normal', { "text-blue-600": activeIndex === 2 })}>{t("monthly")}</span>
                        </div>
                    }
                    key="2">
                    <FollowKPISaleContextProvider type="personal" frequency={2}>
                        <ListItemPersonalFollowKPI frequency={2} />
                    </FollowKPISaleContextProvider>
                </Tabs.TabPane>
                <Tabs.TabPane
                    tab={
                        <div className={classNames('flex flex-row items-center space-x-1 px-4 ', { "border-b-1 border-blue-600": activeIndex === 3 })}>
                            <span className={classNames('font-normal', { "text-blue-600": activeIndex === 3 })}>{t("quarterly")}</span>
                        </div>
                    }
                    key="3">
                    <FollowKPISaleContextProvider type="personal" frequency={3}>
                        <ListItemPersonalFollowKPI frequency={3} />
                    </FollowKPISaleContextProvider>
                </Tabs.TabPane>
                <Tabs.TabPane
                    tab={
                        <div className={classNames('flex flex-row items-center space-x-1 px-4 ', { "border-b-1 border-blue-600": activeIndex === 4 })}>
                            <span className={classNames('font-normal', { "text-blue-600": activeIndex === 4 })}>{t("yearly")}</span>
                        </div>
                    }
                    key="4">
                    <FollowKPISaleContextProvider type="personal" frequency={4}>
                        <ListItemPersonalFollowKPI frequency={4} />
                    </FollowKPISaleContextProvider>
                </Tabs.TabPane>
            </Tabs>
        </div>
    );
});
