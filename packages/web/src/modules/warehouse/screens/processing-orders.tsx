import { Tabs } from "antd";
import classNames from "classnames";
import { ManagementProcessOrderProvider } from "core-modules";
import { WAREHOUSE_PROCESSING_STATE } from "core-server";
import { observer } from "mobx-react";
import { useState } from "react";
import { useTranslation } from "react-i18next";
import { ProcessingHeader } from "../components/process-orders/processing-header";
import { ProcessingList } from "../containers/process-orders/list";

export const ProcessingOrderScreen = observer(() => {
  return <ManagementProcessOrderProvider>
    <ProcessingOrder />
  </ManagementProcessOrderProvider>
})

export const ProcessingOrder = observer(() => {
  const [t, i18n, ready] = useTranslation('warehouse-process-order', { keyPrefix: 'list' });
  // Đặt activeIndex mặc định là ID của tab "waiting_accept_status"
  const [activeIndex, setActiveIndex] = useState<number>(WAREHOUSE_PROCESSING_STATE.WAREHOUSE_PROCESSING_STATE_WAITING);

  const dataTab = [
    {
      id: WAREHOUSE_PROCESSING_STATE.ALL,
      name: t("all"),
    },
    {
      id: WAREHOUSE_PROCESSING_STATE.WAREHOUSE_PROCESSING_STATE_WAITING,
      name: t("waiting_accept_status"),
    },
    {
      id: WAREHOUSE_PROCESSING_STATE.WAREHOUSE_PROCESSING_STATE_ACCEPTED,
      name: t("accepted"),
    },
    {
      id: WAREHOUSE_PROCESSING_STATE.WAREHOUSE_PROCESSING_STATE_DONE,
      name: t("done"),
    },
    {
      id: WAREHOUSE_PROCESSING_STATE.WAREHOUSE_PROCESSING_STATE_REVOKED,
      name: t("revoke"),
    },
    {
      id: WAREHOUSE_PROCESSING_STATE.WAREHOUSE_PROCESSING_STATE_REJECTED,
      name: t("rejected"),
    },
  ];

  const renderTab = (index) => {
    return <ProcessingList warehouse_processing_state={index} />
  }

  return (
    <div className="w-full h-full flex flex-col">
      <>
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
      </>
    </div>
  );
});
