import { StatusSortWarehouse } from "core-assets";
import { ExportWarehouseModel } from "core-model";
import { MultipleSelectExportBillContext, MultipleSelectExportBillType } from "core-modules";
import { observer } from "mobx-react";
import { useTranslation } from "react-i18next";
import { BaseList2 } from "src/based/containers/base-list-2";
import { ItemExportBill } from "./item-export-bill";
interface IProps {
 }
export const ListExportBills = observer(({ }: IProps) => {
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
        <BaseList2<ExportWarehouseModel, MultipleSelectExportBillType>
            context={MultipleSelectExportBillContext}
            renderItem={(item, index) => <ItemExportBill item={item} key={index} context={MultipleSelectExportBillContext} />}
            label={t('label_export_warehouse') || ''}
            dataSort={dataSort}
        />
    )
})