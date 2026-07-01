import { StatusSortWarehouse } from "core-assets";
import { OrderWarehouseModel } from "core-model";
import { MutipleSelectPurchaseOrderConctext, MutipleSelectPurchaseOrderType } from "core-modules";
import { observer } from "mobx-react";
import { useTranslation } from "react-i18next";
import { BaseList2 } from "src/based/containers/base-list-2";
import { ItemPurchaseSelect } from "./item-puchase-select";
interface IProps {
}
export const ListPurchaseOrderChosen = observer(({ }: IProps) => {
    const [t, i18n, ready] = useTranslation('warehouse', { keyPrefix: 'order_list' });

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
        <BaseList2<OrderWarehouseModel, MutipleSelectPurchaseOrderType>
            context={MutipleSelectPurchaseOrderConctext}
            renderItem={(item, index) => <ItemPurchaseSelect item={item} key={index} context={MutipleSelectPurchaseOrderConctext} />}
            label={t('order_list_label') || ''}
            dataSort={dataSort}
        />
    )
})