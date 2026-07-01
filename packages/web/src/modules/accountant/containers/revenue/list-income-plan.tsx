import classNames from "classnames";
import { StatusSortBill } from "core-assets";
import { AccountantScreentType, InCommingPlanModel } from "core-model";
import { IncommingPlanContext, IncommingPlanFilterType, IncommingPlanProvider } from "core-modules";
import { observer } from 'mobx-react';
import { useState } from "react";
import { useTranslation } from "react-i18next";
import { BaseList2 } from "src/based/containers/base-list-2";
import { HeaderTitle } from "../../components/income-planning/header-title";
import { ItemIncomePlan } from "../../components/income-planning/item-income-plan";
import { BillFilterDefault } from "./list/filter-default";
import { BillFilterAdvance } from "./list/filter-default-advance";
import { OrderMissingCollectionPlan } from "./order-miss-collection-plan";
interface IProps {
    type: AccountantScreentType;
}
export const ListInComePlan = observer(({ type }: IProps) => {
    const [t] = useTranslation("accountant", { keyPrefix: "list" });
    const [isHidden, setIsHidden] = useState<boolean>(true);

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
        <div className="w-full flex flex-col overflow-y-auto" style={{ minHeight: "100%" }}>
            <div className={classNames("w-full",
                isHidden ? "h-full" : ""
            )}>
                <IncommingPlanProvider type={type}>
                    <BaseList2<InCommingPlanModel, IncommingPlanFilterType>
                        filter={<BillFilterAdvance />}
                        filterDefault={<BillFilterDefault />}
                        additionLayout={<OrderMissingCollectionPlan setIsHidden={(value) => setIsHidden(value)} />}
                        header={null}
                        renderTitle={<HeaderTitle />}
                        renderItem={(item, index) => <ItemIncomePlan item={item} key={index} />}
                        context={IncommingPlanContext}
                        label={t('bill').toLocaleLowerCase()}
                        dataSort={dataSort}
                    />
                </IncommingPlanProvider>
            </div>
        </div>
    );
})
