import { Tabs } from 'antd';
import classNames from 'classnames';
import { observer } from "mobx-react";
import { useState } from "react";
import { useTranslation } from "react-i18next";
import { ListBillReferenceInContract } from '../common/list-bills-reference-in-contract';
import { ListContractCollectionPlan } from '../common/list-contract-collection-plan';
import { ListExpenseBillReferenceInContract } from '../common/list-expense-bills-reference in-contract';
import { ListSpendingPlanInContract } from '../common/list-spending-plan-in-contract';
import { ContractCollectionDetail } from './contract-collection-detail';
import { ContractDetail } from './contract-detail';

export const TabContractFeatureCategories = observer(() => {
    const [t, i18n, ready] = useTranslation("accountant", { keyPrefix: "expenditure_bill" });
    const [activeIndex, setActiveIndex] = useState<number>(0)

    const dataTab = [
        {
            id: 1,
            name: t("collect_status"),
        },
        {
            id: 2,
            name: t("income_plan"),
        },
        {
            id: 3,
            name: t("expense_voucher"),
        },
        {
            id: 4,
            name: t("receipt_bill"),
        },
        {
            id: 5,
            name: t("expense_plan"),
        },
        {
            id: 6,
            name: t("contract_detail"),
        },
    ]

    const renderTab = (types) => {
        switch (types) {
            case 1:
                return <ContractCollectionDetail />
            case 2:
                return <ListContractCollectionPlan />
            case 3:
                return <ListExpenseBillReferenceInContract />
            case 4:
                return < ListBillReferenceInContract />
            case 5:
                return < ListSpendingPlanInContract />
            case 6:
                return <ContractDetail />
            default:
                return <ContractCollectionDetail />
        }
    }

    return (
        <div className="w-full h-full flex flex-col bg-gray-50">
            <Tabs
                hideAdd
                tabBarStyle={{
                    marginBottom: 0,
                    paddingInline: 8,
                    paddingBottom: 0,
                    height: 28,
                    borderBottomStyle: 'solid', // Set the border style
                    borderBottomWidth: 1,       // Set the border width
                    borderBottomColor: '#E5E7EB',  // Set the border color
                }}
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
    )
})
