import { Tabs } from 'antd';
import classNames from 'classnames';
import { FEE_CHECK_BILL_STATUS } from 'core-model';
import { ManagementCodAndFeesProvider, useManagementCodAndFeesContext } from 'core-modules';
import { observer } from 'mobx-react';
import { useState } from 'react';
import { useTranslation } from 'react-i18next';
import { ListControllingBills } from '../containers/cod-and-fee-reconciliation/list-controlling-bilsl';
import { ControllingBillScreenHeader } from '../containers/cod-and-fee-reconciliation/manage-fee-screen-header';

export const CodAndFeeReconciliationScreen = observer(() => {

    return (
        <ManagementCodAndFeesProvider>
            <ListData />
        </ ManagementCodAndFeesProvider>
    );
});

export const ListData = observer(() => {
    const [t, i18n, ready] = useTranslation('shipping', { keyPrefix: 'fee_and_code_reconciliation' });
    const [activeIndex, setActiveIndex] = useState<number>(0)
    const { isCreateOrUpdate } = useManagementCodAndFeesContext()
    const dataTab = [
        {
            id: FEE_CHECK_BILL_STATUS.ALL,
            name: t("all"),
        },
        {
            id: FEE_CHECK_BILL_STATUS.STATUS_NEW,
            name: t("bill_new"),
        },
        {
            id: FEE_CHECK_BILL_STATUS.STATUS_CONTROLING,
            name: t("bill_inprogress"),
        },
        {
            id: FEE_CHECK_BILL_STATUS.STATUS_FINISHED,
            name: t("bill_complete"),
        },
        {
            id: FEE_CHECK_BILL_STATUS.STATUS_CANCELED,
            name: t("bill_cancel"),
        },
        {
            id: FEE_CHECK_BILL_STATUS.STATUS_DRAFT,
            name: t("darft"),
        },
    ]

    return <div className={classNames("w-full h-full flex flex-col ", { "overflow-y-auto": isCreateOrUpdate })}>
        <ControllingBillScreenHeader />
        <div className="w-full h-full flex flex-col" style={{ minHeight: 0 }}>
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
                        {/* {renderTab(item.id)} */}
                        {activeIndex === item.id && <ListControllingBills status={item.id} />}
                    </Tabs.TabPane>
                )}
            </Tabs>
        </div>
    </div>
})