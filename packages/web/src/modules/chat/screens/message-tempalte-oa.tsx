


import { observer } from 'mobx-react';
import { useTranslation } from 'react-i18next';

import { Tabs } from 'antd';
import classNames from 'classnames';
import { MESSAGE_TEMPLATE_STATUS } from 'core-model';
import { ManagementMessageTemplateOAProvider, useManagementExportWarehousesContext } from 'core-modules';
import { useState } from 'react';
import { ListMessageTemplateOAChat } from '../containers/template-message-OA/list-message-template';
import { ManagementMessageTemplateOaHeader } from '../containers/template-message-OA/management-message-template-oa-header';

export const MessageTemplateOAScreen = observer(() => {

    return (
        <ManagementMessageTemplateOAProvider>
            <ListData />
        </ManagementMessageTemplateOAProvider >
    );
});

export const ListData = observer(() => {
    const [t, i18n, ready] = useTranslation('chat', { keyPrefix: 'template_message_OA' });
    const [activeIndex, setActiveIndex] = useState<number>(0)
    const { isCreateOrUpdate } = useManagementExportWarehousesContext()
    const dataTab = [
        {
            id: MESSAGE_TEMPLATE_STATUS.ALL,
            name: t("all"),
        },
        {
            id: MESSAGE_TEMPLATE_STATUS.WAIT_ACCEPTANCE,
            name: t("wait_accept"),
        },
        {
            id: MESSAGE_TEMPLATE_STATUS.ACCEPTANCE,
            name: t("accepted"),
        },
    ]
    const renderTab = (type) => {
        return <ListMessageTemplateOAChat type={type} />
    }

    return <div className={classNames("w-full h-full flex flex-col ", { "overflow-y-auto": isCreateOrUpdate })}>
        <ManagementMessageTemplateOaHeader />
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