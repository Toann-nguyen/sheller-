import { Tabs } from "antd";
import classNames from "classnames";
import { ManagementSaleOrderProvider } from "core-modules";
import { SALE_APPROVAL_STATE_V3, VIEW_ORDER_TYPE } from "core-server";
import { observer } from "mobx-react";
import { useState } from "react";
import { useTranslation } from "react-i18next";
import { HeaderSaleOrders } from "../components/orders/header-sale-orders";
import { ListSaleOrder } from "../containers/orders/list-sale-order";

export const SaleOrdersScreen = observer(() => {
    return (
        <ManagementSaleOrderProvider>
            <SaleOrders2 />
        </ManagementSaleOrderProvider>
    )
});

const SaleOrders2 = observer(() => {
    const [t] = useTranslation('order');
    const [activeIndex, setActiveIndex] = useState<number>(0)

    const dataTab = [
        {
            id: SALE_APPROVAL_STATE_V3.SALE_APPROVAL_STATE_ALL,
            name: t('all'),
        },
        {
            id: SALE_APPROVAL_STATE_V3.SALE_APPOVAL_STATE_WAIT_APPROVAL,
            name: t('waiting_approval'),
        },
        {
            id: SALE_APPROVAL_STATE_V3.SALE_APPOVAL_STATE_APPROVED,
            name: t('approved'),
        },
        {
            id: SALE_APPROVAL_STATE_V3.SALE_APPOVAL_STATE_REJECTED,
            name: t('rejected'),
        },
        {
            id: SALE_APPROVAL_STATE_V3.SALE_APPOVAL_STATE_CANCELED,
            name: t('cancelled'),
        }
    ];

    const renderTab = (key) => {
        return <ListSaleOrder state={key} viewType={VIEW_ORDER_TYPE.SALE_ORDER} />
    }
    return (
        <div className="w-full h-full flex flex-col">
            <HeaderSaleOrders />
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
    )
})