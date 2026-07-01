import { StatusSortWarehouse } from "core-assets";
import { WarehousePackingBillModel } from "core-model";
import { MutipleSelectPackingBillForExportConctext, MutipleSelectPackingBillForExportType } from "core-modules";
import { observer } from "mobx-react";
import { useTranslation } from "react-i18next";
import { BaseList2 } from "src/based/containers/base-list-2";
import { ItemPackingBillSelect } from "./item-packing_bill";

export const ListPackingBillSelect = observer(() => {
    const [t, i18n, ready] = useTranslation('warehouse-packing');
    const dataSort = [
        {
            key: '-' + StatusSortWarehouse.created_at,
            label: t('created_at_new') || ''
        },
        {
            key: '+' + StatusSortWarehouse.created_at,
            label: t('created_at_old') || ''
        }
    ];
    return (
        <BaseList2<WarehousePackingBillModel, MutipleSelectPackingBillForExportType>
            context={MutipleSelectPackingBillForExportConctext}
            label={t("packing_slip") || ''}
            dataSort={dataSort}
            renderItem={(item, index) => (
                <ItemPackingBillSelect
                    item={item} key={index}
                    context={MutipleSelectPackingBillForExportConctext}
                />
            )} />
    )
});