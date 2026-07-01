import { Tabs } from "antd";
import classNames from "classnames";
import { ExpenditureScreenType } from "core-model";
import { ManagementExpenditureBillsProvider, useManagementExpenditureBillsContext } from "core-modules";
import { observer } from 'mobx-react';
import { useTranslation } from "react-i18next";
import { ExpenditureBillHeader } from "../containers/expenditure/expenditure-bill-header";
import { ListExpenditure } from "../containers/expenditure/list-expenditure-bill";
import { ListExpenditruePlan } from "../containers/expenditure/list-expenditure-plan";
interface IProps {
}

export const ExpenditureReceiptBillsScreen = observer(() => {
    return <ManagementExpenditureBillsProvider>
        <ExpenditureBillsContainer />
    </ManagementExpenditureBillsProvider>
})
export const ExpenditureBillsContainer = observer(() => {
    const [t, i18n, ready] = useTranslation('accountant', { keyPrefix: 'list' });
    const { tabActive, setTabActive } = useManagementExpenditureBillsContext();
    const dataTab = [
        {
            id: ExpenditureScreenType.DEADLINE_OVERDUE,
            name: t("deadline_overdue"),
        },
        {
            id: ExpenditureScreenType.DONE,
            name: t("done"),
        },
        {
            id: ExpenditureScreenType.REJECT,
            name: t("close"),
        },
        {
            id: ExpenditureScreenType.ALL_BILL,
            name: t("all_expense_vouchers"),
        },
    ]

    const renderTab = (key) => {
        if (key == ExpenditureScreenType.ALL_BILL) {
            return tabActive == key && <ListExpenditure type={key} />
        }
        else {
            return tabActive == key && <ListExpenditruePlan type={key} />
        }
    }

    return (
        <div className="w-full h-full flex flex-col overflow-y-auto">
            <ExpenditureBillHeader />
            <div className="w-full h-full flex flex-col overflow-y-auto">
                <Tabs
                    hideAdd
                    tabBarStyle={{ marginBottom: 0, paddingInline: 0, paddingBottom: 0, height: 28 }}
                    onChange={(index) => setTabActive(Number(index) as ExpenditureScreenType)}
                    tabBarGutter={0}
                    activeKey={String(tabActive)}
                >
                    {dataTab.map((item, index) =>
                        <Tabs.TabPane
                            tab={
                                <div className={classNames('flex flex-row items-center space-x-1 px-4 ', { "border-b-1 rounded border-blue-600": tabActive === index })}>
                                    <span className={classNames('font-normal', { "text-blue-600": tabActive === item.id })}>{item.name}</span>
                                </div>
                            }
                            key={String(item.id)}
                        >
                            <div className="flex flex-col h-full w-full">
                                {renderTab(item.id)}
                            </div>
                        </Tabs.TabPane>
                    )}
                </Tabs>
            </div>
        </div>
    );
})