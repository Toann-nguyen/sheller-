import { StatusSortBill } from "core-assets";
import { BillType, InCommingPlanModel } from "core-model";
import { FilterTempReceiptInTabType, TemporaryRecieptBillInTabProvider, TemporaryRecieptBillInTabVContext } from "core-modules";
import { observer } from 'mobx-react';
import { useTranslation } from "react-i18next";
import { BaseList2 } from "src/based/containers/base-list-2";
import { ItemTempReceiptBill } from "../../components/temp-receipt-bill/item-temp-bill";
import { BillFilterDefaultTempReceiptInTab } from "./list/temporary-receipt-bill/filter-default-temp-receipt-in-tab";
import { HeaderTitleTempReceiptBill } from "./list/temporary-receipt-bill/header-title-temp-receipt-in-tab";
interface IProps {
    type: BillType;
}
export const ListTempReceiptBillInTab = observer(({ type }: IProps) => {
    const [t] = useTranslation("accountant", { keyPrefix: "list" });
    const dataSort = [
        {
            key: '+' + StatusSortBill.created_at,
            label: t('payment_at_old') || ''
        },
        {
            key: '-' + StatusSortBill.created_at,
            label: t('payment_at_new') || ''
        },
    ];

    const renderItem = (item, index, type) => {
        if (type === BillType.RECONCILIATION) {
            return <ItemTempReceiptBill index={index} item={item} key={index} />
        }
        if (type === BillType.RECONFIRM) {
            return <ItemTempReceiptBill isShowHistory={true} index={index} item={item} key={index} />
        }
        return null
    }

    return (
        <div className="w-full flex flex-col min-h-full ">
            <TemporaryRecieptBillInTabProvider type={type}>
                <BaseList2<InCommingPlanModel, FilterTempReceiptInTabType>
                    filterDefault={<BillFilterDefaultTempReceiptInTab />}
                    header={null}
                    renderTitle={<HeaderTitleTempReceiptBill />}
                    renderItem={(item, index) => renderItem(item, index, type)}
                    context={TemporaryRecieptBillInTabVContext}
                    label={t('bill').toLocaleLowerCase()}
                    dataSort={dataSort}
                />
            </TemporaryRecieptBillInTabProvider>
        </div>
    );
})
