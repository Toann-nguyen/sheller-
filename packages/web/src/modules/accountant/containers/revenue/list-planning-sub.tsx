import { StatusSortBill } from "core-assets";
import { IncommingPlanContext, IncommingPlanFilterType, IncommingPlanProvider } from "core-modules";
import { IBill } from "core-server";
import { observer } from 'mobx-react';
import { useTranslation } from "react-i18next";
import { BaseList2 } from "src/based/containers/base-list-2";
import { HeaderTitleSub } from "../../components/income-planning/header-title-sub";
import { ItemIncomePlanCancel } from "../../components/income-planning/item-income-plan-cancel";
import { BillFilterDefaultSub } from "./list/filter-default-sub";
interface IProps {
    type: any;
}
export const ListSubPlanningContainer = observer(({ type }: IProps) => {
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
        <div className="w-full flex flex-col min-h-full ">
            <IncommingPlanProvider type={type}>
                <BaseList2<IBill, IncommingPlanFilterType>
                    filterDefault={<BillFilterDefaultSub />}
                    header={null}
                    renderTitle={<HeaderTitleSub />}
                    renderItem={(item, index) => <ItemIncomePlanCancel item={item} key={index} isSub />}
                    context={IncommingPlanContext}
                    label={t('bill').toLocaleLowerCase()}
                    dataSort={dataSort}
                />
            </IncommingPlanProvider>
        </div>
    );
})
