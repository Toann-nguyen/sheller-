import { Tabs } from 'antd';
import classNames from 'classnames';
import { NOTIFICATION_TYPE } from 'core-model';
import { useManagementExportWarehousesContext } from 'core-modules';
import { observer } from 'mobx-react';
import { useState } from 'react';
import { useTranslation } from 'react-i18next';
import { ListNotificationView } from '../containers/notification/list-notification-view';

export const NotificationScreen = observer(() => {
    const [t, i18n, ready] = useTranslation("notification");
    const [activeIndex, setActiveIndex] = useState<number>(0)
    const { isCreateOrUpdate } = useManagementExportWarehousesContext()

    const dataTab = [
        {
            id: NOTIFICATION_TYPE.SYSTEM,
            name: t("system"),
        },
        {
            id: NOTIFICATION_TYPE.ORESS_UPDATE,
            name: t("ores_update"),
        },
    ]

    const renderTab = (type) => {
        return <ListNotificationView type={type} />
    }

    return <div className={classNames("w-full h-full flex flex-col ", { "overflow-y-auto": isCreateOrUpdate })}>
        <div className="border-b border-gray-100 p-3">
            <span className="font-medium">{t("header")}</span>
        </div>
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
                            <div className={classNames('flex flex-row items-center space-x-1 px-4 py-2', { "border-b-1 rounded border-blue-600": activeIndex === index })}>
                                <span className={classNames('font-normal bg-gra', { "text-blue-600": activeIndex === index })}>{item.name}</span>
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