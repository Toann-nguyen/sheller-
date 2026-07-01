import { StatusSortBill } from "core-assets";
import { AccountantScreentType } from "core-model";
import { RecieptBillContext, RecieptBillFilterType, RecieptBillProvider } from "core-modules";
import { IBill } from "core-server";
import { observer } from 'mobx-react';
import { useTranslation } from "react-i18next";
import { BaseList2 } from "src/based/containers/base-list-2";
import { HeaderTitleReceipt } from "../../components/receipt-bill/header-title";
import { ItemReceiptBill } from "../../components/receipt-bill/item-receipt-bill";
import { ReceiptBillBillFilterDefault } from "./list/receipt-bill/filter-default";
import { FilterReceiptToolbarCustom } from "./list/receipt-bill/filter-receipt-toolbar-custom";
import { TemporaryReceipt } from "./temporary-receipt";
interface IProps {
    type: AccountantScreentType;
}
export const ReceiptListBillContainer = observer(({ type }: IProps) => {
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

    return (
        <div className="w-full flex flex-col overflow-y-auto" style={{ minHeight: "100%" }}>
            <div className="w-full">
                <RecieptBillProvider type={type}>
                    <BaseList2<IBill, RecieptBillFilterType>
                        filter={<div></div>}
                        filterDefault={<ReceiptBillBillFilterDefault />}
                        additionLayout={<TemporaryReceipt />}
                        header={null}
                        filterToobarCustom={<FilterReceiptToolbarCustom />}
                        renderTitle={<HeaderTitleReceipt />}
                        renderItem={(item, index) => <ItemReceiptBill item={item} key={index} />}
                        context={RecieptBillContext}
                        label={t('bill').toLocaleLowerCase()}
                        dataSort={dataSort}
                    />
                </RecieptBillProvider>
            </div>
        </div>
    );
})
