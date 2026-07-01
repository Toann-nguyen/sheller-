import { StatusSortWarehouse } from "core-assets";
import { PackingRequirementsWarehouseModel } from "core-model";
import { MutipleSelectRequestPackingBillConctext, MutipleSelectRequestPackingBillType } from "core-modules";
import { observer } from "mobx-react";
import { useTranslation } from "react-i18next";
import { BaseList2 } from "src/based/containers/base-list-2";
import { ItemRequestPacking } from "./item-request-packing";

export const ListRequestPackingBill = observer(() => {
    const [t, i18n, ready] = useTranslation("packing_requirements");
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
        <BaseList2<PackingRequirementsWarehouseModel, MutipleSelectRequestPackingBillType>
            context={MutipleSelectRequestPackingBillConctext}
            label={t("label_list") || ''}
            dataSort={dataSort}
            renderItem={(item, index) => (
                <ItemRequestPacking
                    item={item} key={index}
                    context={MutipleSelectRequestPackingBillConctext}
                />
            )} />
    )
});