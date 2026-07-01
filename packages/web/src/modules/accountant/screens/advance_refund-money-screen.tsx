import { Tabs } from "antd";
import classNames from "classnames";
import { ADVANCE_REFUND_MONEY_STATUS } from "core-model";
import { CreateAdvanceRefundMoneyProvider, ManagementAdvanceMoneyProvider, useManagementAdvanceMoneyContext } from "core-modules";
import { observer } from "mobx-react";
import { useTranslation } from "react-i18next";
import { AdvanceRefundMoneyHeader } from "../containers/advance-refund-money/advance-refund-money-header";
import { ListingAdvanceRefundMoney } from "../containers/advance-refund-money/listing-advance-refund-money";

export const AdvanceRefundMoneyScreen = observer(() => {
    return (
        <ManagementAdvanceMoneyProvider>
            <CreateAdvanceRefundMoneyProvider>
                <ListData />
            </CreateAdvanceRefundMoneyProvider>
        </ManagementAdvanceMoneyProvider >
    );
});


export const ListData = observer(() => {
    const [t, i18n, ready] = useTranslation('accountant', { keyPrefix: 'advance_refund_money' });
    const { tabActive, setTabActive } = useManagementAdvanceMoneyContext();
    const { isCreateOrUpdate } = useManagementAdvanceMoneyContext()
    const dataTab = [
        {
            id: ADVANCE_REFUND_MONEY_STATUS.STATUS_OVERDUE,
            name: t("payments_due_and_overdue"),
        },
        {
            id: ADVANCE_REFUND_MONEY_STATUS.STATUS_NEW,
            name: t("new_advance"),
        },
        {
            id: ADVANCE_REFUND_MONEY_STATUS.STATUS_APPROVAL,
            name: t("approving"),
        },
        {
            id: ADVANCE_REFUND_MONEY_STATUS.STATUS_APPROVAL_APPROVED,
            name: t("agree_to_pay"),
        },
        {
            id: ADVANCE_REFUND_MONEY_STATUS.STATUS_EXPENSE,
            name: t("expense"),
        },
        {
            id: ADVANCE_REFUND_MONEY_STATUS.STATUS_APPROVAL_REJECTED,
            name: t("refuse"),
        },
        {
            id: ADVANCE_REFUND_MONEY_STATUS.STATUS_FINISHED,
            name: t("advance_completed"),
        },
        {
            id: ADVANCE_REFUND_MONEY_STATUS.STATUS_ALL,
            name: t("all_advances"),
        },
        {
            id: ADVANCE_REFUND_MONEY_STATUS.STATUS_REIMEBURSEMENT,
            name: t("reimbursement"),
        }
    ]
    const renderTab = (types: number) => {
        return <ListingAdvanceRefundMoney types={types} />
    }

    return <div className={classNames("w-full h-full flex flex-col ", { "overflow-y-auto": isCreateOrUpdate })}>
        <AdvanceRefundMoneyHeader />
        <div className="w-full h-full flex flex-col min-h-0">
            <Tabs
                hideAdd
                tabBarStyle={{ marginBottom: 0, paddingInline: 0, paddingBottom: 0, height: 28 }}
                onChange={(index) => setTabActive(Number(index) as ADVANCE_REFUND_MONEY_STATUS)}
                tabBarGutter={0}
            >
                {dataTab.map((item, index) =>
                    <Tabs.TabPane
                        tab={
                            <div className={classNames('flex flex-row items-center space-x-1 px-4 ', { "border-b-1 rounded border-blue-600": tabActive === index })}>
                                <span className={classNames('font-normal', { "text-blue-600": tabActive === index })}>{item.name}</span>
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
