


import { observer } from 'mobx-react';
import { useTranslation } from 'react-i18next';

import { Tabs } from 'antd';
import classNames from 'classnames';
import { PROFILE_STATUS } from 'core-model';
import { ManagementProfileOAProvider, useManagementExportWarehousesContext } from 'core-modules';
import { useState } from 'react';
import { ListProfileOAChat } from '../containers/profile-OA/list-data-profile';
import { ManagementProfileHeader } from '../containers/profile-OA/management-prodile-oa-header';

export const ProfileOAScreen = observer(() => {

    return (
        <ManagementProfileOAProvider>
            <ListData />
        </ManagementProfileOAProvider >
    );
});

export const ListData = observer(() => {
    const [t, i18n, ready] = useTranslation('chat', { keyPrefix: 'profile_OA' });
    const [activeIndex, setActiveIndex] = useState<number>(0)
    const { isCreateOrUpdate } = useManagementExportWarehousesContext()
    const dataTab = [
        {
            id: PROFILE_STATUS.ALL,
            name: t("all"),
        },
        {
            id: PROFILE_STATUS.PENDING,
            name: t("wait_accept"),
        },
        {
            id: PROFILE_STATUS.APPROVED,
            name: t("accepted"),
        },
        {
            id: PROFILE_STATUS.REJECTED,
            name: t("cancel"),
        },
    ]
    const renderTab = (type) => {
        return <ListProfileOAChat type={type} />
    }

    return <div className={classNames("w-full h-full flex flex-col ", { "overflow-y-auto": isCreateOrUpdate })}>
        <ManagementProfileHeader />
        <div className="w-full h-full flex flex-col">
            <Tabs
                hideAdd
                tabBarStyle={{ marginBottom: 0, paddingInline: 8, paddingBottom: 0, height: 28 }}
                onChange={(index) => setActiveIndex(Number(index))}
                tabBarGutter={0}
            >
                {dataTab.map((item, index) =>
                    <Tabs.TabPane
                        tab={
                            <div className={classNames('flex flex-row items-center space-x-1 px-4 ', { "border-b-1 rounded border-blue-600": activeIndex === index })}>
                                <span className={classNames('font-normal', { "text-blue-600": activeIndex === index })}>{item.name}</span>
                            </div>
                        }
                        key={String(index)}
                    >
                        {renderTab(item.id)}
                    </Tabs.TabPane>
                )}
            </Tabs>
        </div>
    </div>
})