import { Tabs } from "antd";
import classNames from "classnames";
import { ManagementProcessOrderProvider } from "core-modules";
import { STATE_PROCESSING_ORDER_ASSIGN } from "core-server";
import { observer } from "mobx-react";
import { useState } from "react";
import { useTranslation } from "react-i18next";
import { ProcessingHeader } from "../components/processing/processing-header";
import { ProcessingList } from "../containers/processing/list";
export const ProcessingOrderScreen = observer(() => {
  return <ManagementProcessOrderProvider>
    <ProcessingOrder />
  </ManagementProcessOrderProvider>
})
export const ProcessingOrder = observer(() => {
  const [t, i18n, ready] = useTranslation('process_order', { keyPrefix: 'list' });
  const [activeIndex, setActiveIndex] = useState<number>(STATE_PROCESSING_ORDER_ASSIGN.STATE_NEW)

  const dataTab = [
    {
      id: STATE_PROCESSING_ORDER_ASSIGN.ALL,
      name: t('all'),
    },
    {
      id: STATE_PROCESSING_ORDER_ASSIGN.STATE_NEW,
      name: t('new'),
    },
    {
      id: STATE_PROCESSING_ORDER_ASSIGN.STATE_WAITING_RESPONSE,
      name: t('waiting_response_status'),
    },
    {
      id: STATE_PROCESSING_ORDER_ASSIGN.STATE_REJECTED,
      name: t('rejected'),
    },
    {
      id: STATE_PROCESSING_ORDER_ASSIGN.STATE_ACCEPTED,
      name: t('accept_status'),
    },
    {
      id: STATE_PROCESSING_ORDER_ASSIGN.STATE_CANCELLED,
      name: t('cancel_status'),
    },
  ];

  const renderTab = (key) => {
    return <ProcessingList type={key} />
  }

  return (
    <div className="w-full h-full flex flex-col">
      <ProcessingHeader />
      <div className="w-full h-full flex flex-col min-h-0">
        <Tabs
          hideAdd
          tabBarStyle={{ marginBottom: 0, paddingInline: 8, paddingBottom: 0, height: 28 }}
          activeKey={String(activeIndex)} // Set active key
          onChange={(index) => setActiveIndex(Number(index))}
          tabBarGutter={0}
        >
          {dataTab.map((item, index) =>
            <Tabs.TabPane
              tab={
                <div className={classNames('flex flex-row items-center space-x-1 px-4 ', { "border-b-1 rounded border-blue-600": activeIndex === index })}>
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
