import { Tabs } from "antd";
import classNames from "classnames";
import { ROLE } from "core-assets";
import { checkPermissionRole } from "core-common";
import { AccountantScreentType, BillType } from "core-model";
import { ManagementAccountantBillsProvider, useManagementAccountantBillsContext } from "core-modules";
import { observer } from 'mobx-react';
import { useTranslation } from "react-i18next";
import { ListInComePlan } from "../containers/revenue/list-income-plan";
import { ListSubPlanningContainer } from "../containers/revenue/list-planning-sub";
import { ReceiptListBillContainer } from "../containers/revenue/list-receipt-bill";
import { ListReceiptBillTabComplete } from "../containers/revenue/list-receipt-bill-tab-complete";
import { ListTempReceiptBillInTab } from "../containers/revenue/list-temp-receipt-bill";
import { AccountantBillHeader } from "../containers/revenue/list/accountant-bill-header";
interface IProps {
}

export const AccountantReceiptBillsScreen = observer(() => {
    return <ManagementAccountantBillsProvider>
        <AccountantBillsContainer />
    </ManagementAccountantBillsProvider>
})
export const AccountantBillsContainer = observer(() => {
    const [t, i18n, ready] = useTranslation('accountant', { keyPrefix: 'list' });
    const { tabActive, setTabActive } = useManagementAccountantBillsContext();
    const isAccountant = checkPermissionRole(ROLE.ROLE_TYPE_OWS_ACCOUNTANT)
    let dataTab = [
        {
            key: 1,
            id: AccountantScreentType.DEADLINE_OVERDUE,
            name: t("deadline_overdue"),
        },
        {
            key: 2,
            id: BillType.RECONCILIATION,
            name: t("reconciliation"),
        },
        {
            key: 3,
            id: BillType.RECONFIRM,
            name: t("reconfirm"),
        },
        {
            key: 4,
            id: AccountantScreentType.DONE,
            name: t("done"),
        },
        {
            key: 6,
            id: AccountantScreentType.REJECT,
            name: t("close"),
        },
        {
            key: 7,
            id: AccountantScreentType.ALL_BILL,
            name: t("all_bill"),
        },
    ]

    const renderTab = (item) => {
        if (item.key === 1) {
            return tabActive == item.key && <ListInComePlan type={item.id} />
        }
        if (item.key === 2) {
            return tabActive == item.key && <ListTempReceiptBillInTab type={item.id} />
        }
        if (item.key === 3) {
            return tabActive == item.key && <ListTempReceiptBillInTab type={item.id} />
        }
        if (item.key === 4) {
            return tabActive == item.key && <ListReceiptBillTabComplete type={item.id} />
        }
        if (item.key === 6) {
            return tabActive == item.key && <ListSubPlanningContainer type={item.id} />
        }
        if (item.key === 7) {
            return tabActive == item.key && <ReceiptListBillContainer type={item.id} />
        }
        return null
    }

    return (
        <div className="w-full h-full flex flex-col overflow-y-auto">
            <AccountantBillHeader />
            <div className="w-full h-full flex flex-col overflow-y-auto">
                <Tabs
                    hideAdd
                    tabBarStyle={{ marginBottom: 0, paddingInline: 0, paddingBottom: 0, height: 28 }}
                    onChange={(index) => setTabActive(Number(index) as AccountantScreentType)}
                    tabBarGutter={0}
                    activeKey={String(tabActive)}
                >
                    {dataTab.map((item, index) =>
                        <Tabs.TabPane
                            tab={
                                <div className={classNames('flex flex-row items-center space-x-1 px-4 ', { "border-b-1 rounded border-blue-600": tabActive === index })}>
                                    <span className={classNames('font-normal', { "text-blue-600": tabActive === item.key })}>{item.name}</span>
                                </div>
                            }
                            key={item.key}
                        >
                            <div className="flex flex-col h-full w-full">
                                {renderTab(item)}
                            </div>
                        </Tabs.TabPane>
                    )}
                </Tabs>
            </div>
        </div>
    );
})