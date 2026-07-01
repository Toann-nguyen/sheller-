import { Tabs } from "antd";
import classNames from "classnames";
import { TRANSFER_WITHDRAWAL_MONEY_SCREEN_TYPE } from "core-model";
import { ManagementTransferWithdrawMoneyProvider, useManagementTransferWithdrawMoneyContext } from "core-modules";
import { observer } from "mobx-react";
import { useTranslation } from "react-i18next";
import { ListExpenditureBills } from "../containers/transfer-money/list-expenditure-bills";
import { ListTransferWithdrawalMoney } from "../containers/transfer-money/list-transfer-withdrawal-money";
import { TransferWithdrawalMoneyHeaderContainer } from "../containers/transfer-money/transfer-withdrawal-money-header-container";

export const TransferWithdrawalMoneyScreen = observer(() => {
    return (
        <ManagementTransferWithdrawMoneyProvider>
            <TransferMoneyContainer />
        </ManagementTransferWithdrawMoneyProvider>
    )
});

export const TransferMoneyContainer = observer(() => {
    const [t, i18n, ready] = useTranslation('accountant', { keyPrefix: 'transfer_money' });
    const { tabActive, setTabActive } = useManagementTransferWithdrawMoneyContext();
    const dataTab = [
        {
            id: TRANSFER_WITHDRAWAL_MONEY_SCREEN_TYPE.MONEY_TRANSFER_HISTORY,
            name: t("money_transfer_history"),
        },
        {
            id: TRANSFER_WITHDRAWAL_MONEY_SCREEN_TYPE.EXPENSE_BILL,
            name: t("expenditure_bill")
        }

    ]

    const renderTab = (key) => {
        if (key === TRANSFER_WITHDRAWAL_MONEY_SCREEN_TYPE.MONEY_TRANSFER_HISTORY) {
            return tabActive == key && <ListTransferWithdrawalMoney />
        } else {
            return tabActive == key && <ListExpenditureBills />
        }
    }

    return (
        <div className="w-full h-full flex flex-col overflow-y-auto">
            <TransferWithdrawalMoneyHeaderContainer />
            <div className="w-full h-full flex flex-col overflow-y-auto">
                <Tabs
                    hideAdd
                    tabBarStyle={{ marginBottom: 0, paddingInline: 0, paddingBottom: 0, height: 28 }}
                    onChange={(index) => setTabActive(Number(index) as TRANSFER_WITHDRAWAL_MONEY_SCREEN_TYPE)}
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