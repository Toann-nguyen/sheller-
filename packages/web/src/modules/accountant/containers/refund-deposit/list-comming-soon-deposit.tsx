import { StatusSortBill } from "core-assets"
import { AccountantScreentType, InCommingPlanModel } from "core-model"
import { DepositContext, DepositFilterType, DepositProvider } from "core-modules"
import { observer } from "mobx-react"
import { useTranslation } from "react-i18next"
import { BaseList2 } from "src/based/containers/base-list-2"
import { HeaderTitleIncomeDeposit } from "../../components/refund-deposit/header-title-income-deposit"
import { ItemIncomePlanDeposit } from "../../components/refund-deposit/item-income-plan-deposit"
import { FilterDepositDefault } from "./filter/filter-deposit-default"

export const ListCommingSoonDeposit = observer(() => {
    const [t] = useTranslation("accountant", { keyPrefix: "list" });

    const dataSort = [
        {
            key: '+' + StatusSortBill.expected_date,
            label: t('payment_due_date_at_old') || ''
        },
        {
            key: '-' + StatusSortBill.expected_date,
            label: t('payment_due_date_at_new') || ''
        },
    ];

    return (
        <DepositProvider is_deposit={1} type={AccountantScreentType.DEADLINE_OVERDUE}>
            <BaseList2<InCommingPlanModel, DepositFilterType>
                // filter={<BillFilterAdvance />}
                filterDefault={<FilterDepositDefault />}
                header={null}
                renderTitle={<HeaderTitleIncomeDeposit />}
                renderItem={(item, index) => <ItemIncomePlanDeposit item={item} key={index} />}
                context={DepositContext}
                label={t('bill').toLocaleLowerCase()}
                dataSort={dataSort}
            />
        </DepositProvider>
    )
})

