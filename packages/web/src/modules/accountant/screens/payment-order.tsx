
import { observer } from 'mobx-react';
import { useTranslation } from 'react-i18next';

import { Tabs } from 'antd';
import classNames from 'classnames';
import { PAYMENT_ORDER_APPROVE_STATUS } from 'core-model';
import { ManagementPaymentOrdersProvider, useManagementPaymentOrdersContext } from 'core-modules';
import { useState } from 'react';
import { ListPaymentOrder } from '../containers/payment-order/list-payment-order';
import { PaymentOrderHeaderContainer } from '../containers/payment-order/payment-order-header';

export const PaymentOrder = observer(() => {

    return (
        <ManagementPaymentOrdersProvider>
            <ListData />
        </ManagementPaymentOrdersProvider >
    );
});

const ListData = observer(() => {
    const [t, i18n, ready] = useTranslation("payment-order");
    const [activeIndex, setActiveIndex] = useState<number>(0)
    const { isCreateOrUpdate } = useManagementPaymentOrdersContext()
    const dataTab = [
        {
            id: PAYMENT_ORDER_APPROVE_STATUS.ALL,
            name: t("all"),
        },
        {
            id: PAYMENT_ORDER_APPROVE_STATUS.NEW,
            name: t("new_payment_request"),
        },
        {
            id: PAYMENT_ORDER_APPROVE_STATUS.WATTING_APPROVE,
            name: t("pending_approval"),
        },
        {
            id: PAYMENT_ORDER_APPROVE_STATUS.APPROVED,
            name: t("approve_payment"),
        },
        {
            id: PAYMENT_ORDER_APPROVE_STATUS.REJECT,
            name: t("decline"),
        },
        {
            id: PAYMENT_ORDER_APPROVE_STATUS.PAID,
            name: t("paid"),
        },
        {
            id: PAYMENT_ORDER_APPROVE_STATUS.EXPENSE,
            name: t("pay"),
        },
    ]
    const renderTab = (types) => {
        return <ListPaymentOrder types={types} />
    }

    return <div className={classNames("w-full h-full flex flex-col ", { "overflow-y-auto": isCreateOrUpdate })}>
        <PaymentOrderHeaderContainer />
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