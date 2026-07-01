
import { observer } from 'mobx-react';
import { useTranslation } from 'react-i18next';

import { Tabs } from 'antd';
import classNames from 'classnames';
import { DepositStatus } from 'core-model';
import { ManagementRefundDepositProvider, useManagementExportWarehousesContext } from 'core-modules';
import { useState } from 'react';
import { ListCommingSoonDeposit } from '../containers/refund-deposit/list-comming-soon-deposit';
import { ListCommmingSoonRefund } from '../containers/refund-deposit/list-comming-soon-refund';
import { ListingRefundDepositScreen } from '../containers/refund-deposit/list-refund-deposit-screen';
import { RefundDepositHeader } from '../containers/refund-deposit/refund-deposist-header';

export const RefundDepositScreen = observer(() => {

    return (
        <ManagementRefundDepositProvider>
            <ListData />
        </ManagementRefundDepositProvider >
    );
});

export const ListData = observer(() => {
    const [t, i18n, ready] = useTranslation('accountant', { keyPrefix: 'refund_deposit' });
    const [activeIndex, setActiveIndex] = useState<number>(0)
    const { isCreateOrUpdate } = useManagementExportWarehousesContext()
    const dataTab = [
        {
            id: DepositStatus.DUE_SOON_RECEIPT,
            name: t("due_soon_and_overdue_deposit"),
        },
        {
            id: DepositStatus.DUE_SOON_EXPENSE,
            name: t("due_soon_and_overdue_refund"),
        },
        {
            id: DepositStatus.NOT_DEPOSIT,
            name: t("not_collected"),
        },
        {
            id: DepositStatus.DEPOSIT,
            name: t("deposited"),
        },
        {
            id: DepositStatus.REFUNDED,
            name: t("refunded"),
        },
        {
            id: DepositStatus.CANCELLED,
            name: t("cancelled"),
        },
        {
            id: DepositStatus.ALL,
            name: t("all"),
        },
    ]
    const renderTab = (type) => {
        if (type == DepositStatus.DUE_SOON_RECEIPT) {
            return <ListCommingSoonDeposit />
        }
        if (type == DepositStatus.DUE_SOON_EXPENSE) {
            return <ListCommmingSoonRefund />
        }
        if (
            type == DepositStatus.ALL ||
            type == DepositStatus.NOT_DEPOSIT ||
            type == DepositStatus.DEPOSIT ||
            type == DepositStatus.REFUNDED ||
            type == DepositStatus.CANCELLED
        ) {
            return <ListingRefundDepositScreen type={type} />
        }
        return null
    }

    return <div className={classNames("w-full h-full flex flex-col ", { "overflow-y-auto": isCreateOrUpdate })}>
        <RefundDepositHeader />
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
                        {activeIndex === index && renderTab(item.id)}
                    </Tabs.TabPane>
                )}
            </Tabs>
        </div>
    </div>
})
