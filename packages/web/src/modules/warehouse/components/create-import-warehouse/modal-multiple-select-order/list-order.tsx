import { StatusSortWarehouse } from "core-assets";
import { RETURN_OBJ_TYPE } from "core-model";
import { MultipleSelectOrderContext, MultipleSelectOrderType } from "core-modules";
import { IOrder } from "core-server";
import { observer } from "mobx-react";
import { useTranslation } from "react-i18next";
import { BaseList2 } from "src/based/containers/base-list-2";
import { ItemOrderSelect } from "./item-order-select";
interface IProps {
    returnOptionType?: RETURN_OBJ_TYPE
}
export const ListOrderForMultipleSelect = observer(({ returnOptionType }: IProps) => {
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

            renderItem={(item, index) => {
                if (returnOptionType == RETURN_OBJ_TYPE.RETURN_OBJ_TYPE_CUSTOMER) {
                    return <ItemOrderSelect item={item} key={index} context={MultipleSelectOrderContext} />
                }
                if (returnOptionType == RETURN_OBJ_TYPE.RETURN_OBJ_TYPE_SHIPPING_VENDOR) {
                    return <div></div>
                }
                return undefined
            }}
            label={tlist('order') || ''}
            dataSort={dataSort}
        />
    )
})