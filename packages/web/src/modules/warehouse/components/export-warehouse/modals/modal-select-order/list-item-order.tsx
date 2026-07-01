

import { StatusSortWarehouse } from "core-assets";
import { MultipleSelectOrderContext, MultipleSelectOrderType } from "core-modules";
import { IOrder } from "core-server";
import { observer } from "mobx-react";
import { useTranslation } from "react-i18next";
import { BaseList2 } from "src/based/containers/base-list-2";
import { ItemSelectOrder } from "./item-select-order";
interface IProps {
}
export const ListItemSelectedOrder = observer(({ }: IProps) => {
    const [t, i18n, ready] = useTranslation('warehouse');
    const [tlist] = useTranslation('warehouse', { keyPrefix: 'create_warehouse' });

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
        <BaseList2<IOrder, MultipleSelectOrderType>
            context={MultipleSelectOrderContext}
            renderItem={(item, index) => <ItemSelectOrder item={item} key={index} context={MultipleSelectOrderContext} />}
            label={tlist('order') || ''}
            dataSort={dataSort}
        />
    )
})