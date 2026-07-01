import { StatusSortBill } from "core-assets";
import { ExpenditureScreenType, SpendingPlanModel } from "core-model";
import { RefundContext, RefundFilterType, RefundProvider } from "core-modules";
import { observer } from 'mobx-react';
import { useTranslation } from "react-i18next";

import { BaseList2 } from "src/based/containers/base-list-2";
import { HeaderTitleExpensePlanRefund } from "../../components/refund-deposit/header-title-spending-refund";
import { ItemSpendingPlanRefund } from "../../components/refund-deposit/item-spending-plan-refund";
import { RefundFilterDefault } from "./filter/filter-refund-default";
interface IProps {
}
export const ListCommmingSoonRefund = observer(({ }: IProps) => {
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
        <RefundProvider is_deposit={1} type={ExpenditureScreenType.DEADLINE_OVERDUE}>
            <BaseList2<SpendingPlanModel, RefundFilterType>
                // filter={<ExpenseFilterAdvance />}
                filterDefault={<RefundFilterDefault />}
                renderTitle={<HeaderTitleExpensePlanRefund />}
                renderItem={(item, index) => <ItemSpendingPlanRefund item={item} key={index} />}
                context={RefundContext}
                label={t('expense_plan').toLocaleLowerCase()}
                dataSort={dataSort}
            />
        </RefundProvider>
    );
})
