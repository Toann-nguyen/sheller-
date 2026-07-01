import { StatusSortWarehouse } from "core-assets";
import { ImportWarehouseModel } from "core-model";
import { MultipleSelectImportBillContext, MultipleSelectImportBillType } from "core-modules";
import { observer } from "mobx-react";
import { useTranslation } from "react-i18next";
import { BaseList2 } from "src/based/containers/base-list-2";
import { ItemImportBill } from "./item-import-bill";

export const ListImportBill = observer(() => {
    const [t, i18n, ready] = useTranslation("warehouse");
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
        <BaseList2<ImportWarehouseModel, MultipleSelectImportBillType>
            context={MultipleSelectImportBillContext}
            label={t("label_order_warehouse") || ''}
            dataSort={dataSort}
            renderItem={(item, index) => (
                <ItemImportBill
                    item={item} key={index}
                    context={MultipleSelectImportBillContext}
                />
            )}
        />
    )
});