import { StatusSortBill } from "core-assets";
import { ExpenditureScreenType, SpendingPlanModel } from "core-model";
import { ExpenseBillContext, ExpenseBillFilterType, ExpenseBillProvider } from "core-modules";
import { observer } from 'mobx-react';
import { useTranslation } from "react-i18next";
import { BaseList2 } from "src/based/containers/base-list-2";
import { HeaderTitleExpense } from "../../components/expense-bill/header-title";
import { ItemExpensetBill } from "../../components/expense-bill/item-expense-bill";
import { ExpenseBillFilterDefault } from "./expenditure-bill/filter-default";
interface IProps {
    type: ExpenditureScreenType;
}
export const ListExpenditure = observer(({ type }: IProps) => {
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

    return (
        <div className="w-full flex flex-col overflow-y-auto" style={{ minHeight: "100%" }}>
            <div className="w-full h-full">
                <ExpenseBillProvider type={type}>
                    <BaseList2<SpendingPlanModel, ExpenseBillFilterType>
                        filter={<div></div>}
                        filterDefault={<ExpenseBillFilterDefault />}
                        // additionLayout={<TemporaryExpenditure />}
                        header={null}
                        renderTitle={<HeaderTitleExpense />}
                        renderItem={(item, index) => <ItemExpensetBill item={item} key={index} />}
                        context={ExpenseBillContext}
                        label={t('expense_voucher').toLocaleLowerCase()}
                        dataSort={dataSort}
                    />
                </ExpenseBillProvider>
            </div>
        </div>
    );
})
