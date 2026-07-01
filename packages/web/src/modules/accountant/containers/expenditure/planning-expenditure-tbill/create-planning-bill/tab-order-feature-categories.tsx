import { Tabs } from 'antd';
import classNames from 'classnames';
import { observer } from "mobx-react";
import { useState } from "react";
import { useTranslation } from "react-i18next";
import { ListBillReference } from '../common/list-bills-reference';
import { ListCollectionPlan } from '../common/list-collection-plan';
import { ListExpenseBillReference } from '../common/list-expense-bills-reference';
import { ListSpendingPlan } from '../common/list-spending-plan';
import { OrderColelctionDetail } from './order-collection-detail';
import { OrderDetail } from './order-detail';

export const TabOrderFeatureCategories = observer(() => {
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
            name: t("receipt_bill"),
        },
        {
            id: 4,
            name: t("expense_plan"),
        },
        {
            id: 5,
            name: t("expense_voucher"),
        },
        {
            id: 6,
            name: t("order_detail"),
        },
    ]

    const renderTab = (types) => {
        switch (types) {
            case 1:
                return <OrderColelctionDetail />
            case 2:
                return <ListCollectionPlan />
            case 3:
                return <ListBillReference />
            case 4:
                return <ListSpendingPlan />
            case 5:
                return <ListExpenseBillReference />
            case 6:
                return <OrderDetail />
            default:
                return <OrderColelctionDetail />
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
