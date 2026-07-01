import classNames from "classnames";
import { StatusSortBill } from "core-assets";
import { ExpenditureScreenType, SpendingPlanModel } from "core-model";
import { SpendingPlanContext, SpendingPlanFilterType, SpendingPlanProvider } from "core-modules";
import { observer } from 'mobx-react';
import { useTranslation } from "react-i18next";

import { BaseList2 } from "src/based/containers/base-list-2";
import { HeaderTitleExpensePlan } from "../../components/spending-plan/header-title";
import { ItemSpendingPlan } from "../../components/spending-plan/item-spending-plan";
import { ExpensePlanFilterDefault } from "./planning-expenditure-tbill/filter/filter-default";
import { ExpenseFilterAdvance } from "./planning-expenditure-tbill/filter/filter-default-advance";
import { ExpenseFilterAdvanceSubtab } from "./planning-expenditure-tbill/filter/filter-default-advance sub-tab";
import { ExpensePlanFilterDefaultSub } from "./planning-expenditure-tbill/filter/filter-default-sub";
// import { ExpenseBillFilterDefault } from "./expenditure-bill/filter-default";
interface IProps {
    type: ExpenditureScreenType;
}
export const ListExpenditruePlan = observer(({ type }: IProps) => {
    const [t] = useTranslation("accountant", { keyPrefix: "list" });

    const dataSort = [
        {
            key: '-' + StatusSortBill.created_at,
            label: t('created_at_new') || ''
        },
        {
            key: '+' + StatusSortBill.created_at,
            label: t('created_at_old') || ''
        },
    ];

    const returnFilterDefault = (type) => {
        if (type == ExpenditureScreenType.DEADLINE_OVERDUE) {
            return <ExpensePlanFilterDefault />
        }
        return <ExpensePlanFilterDefaultSub />
    }

    const returnFilterAdvance = (type) => {
        if (type == ExpenditureScreenType.DEADLINE_OVERDUE) {
            return <ExpenseFilterAdvance />
        }
        return <ExpenseFilterAdvanceSubtab />
    }


    return (
        <div className="w-full flex flex-col overflow-y-auto" style={{ minHeight: "100%" }}>
            <div className={classNames("w-full h-full")}>
                <SpendingPlanProvider type={type}>
                    <BaseList2<SpendingPlanModel, SpendingPlanFilterType>
                        filter={returnFilterAdvance(type)}
                        filterDefault={returnFilterDefault(type)}
                        renderTitle={<HeaderTitleExpensePlan />}
                        renderItem={(item, index) => <ItemSpendingPlan item={item} key={index} />}
                        context={SpendingPlanContext}
                        label={t('expense_plan').toLocaleLowerCase()}
                        dataSort={dataSort}
                    />
                </SpendingPlanProvider>
            </div>
        </div>
    );
})
