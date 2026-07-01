import { StatusSortWarehouse } from "core-assets";
import { MultipleSelectPackingBillContext, MultipleSelectPackingBillType } from "core-modules";
import { PackingWarehouseModelExtend } from "core-server";
import { observer } from "mobx-react";
import { useTranslation } from "react-i18next";
import { BaseList2 } from "src/based/containers/base-list-2";
import { ItemPackingBill } from "./item-packing-bill";
interface IProps {
    context: any
}
export const ListPackingBill = observer(({ context }: IProps) => {
    const [tList] = useTranslation('warehouse');
    const [t, i18n, ready] = useTranslation('warehouse', { keyPrefix: 'create_warehouse' });

    const dataSort = [
        {
            key: '-' + StatusSortWarehouse.created_at,
            label: tList('created_at_new') || ''
        },
        {
            key: '+' + StatusSortWarehouse.created_at,
            label: tList('created_at_old') || ''
        }
    ];


    return (
        <BaseList2<PackingWarehouseModelExtend, MultipleSelectPackingBillType>
            context={MultipleSelectPackingBillContext}
            renderItem={(item, index) => <ItemPackingBill item={item} key={index} context={context} />}
            label={t('bill_packing_warehouse') || ''}
            dataSort={dataSort}
        />
    )
})