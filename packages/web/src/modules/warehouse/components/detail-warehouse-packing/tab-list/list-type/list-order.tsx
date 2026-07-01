import { WarehouseDetailPackingProductsContext, WarehouseDetailPackingProductsProvider, useDetailPackingWarehousesContext } from "core-modules";
import { observer } from "mobx-react";
import { useTranslation } from "react-i18next";
import { BaseListLocal } from "src/based/containers/base-list-local";
import { ItemOrder } from "../items/item-order";

interface IProps {
}
export const ListOrder = observer(({  }: IProps) => {
    const { detail, } = useDetailPackingWarehousesContext();
    const [t, i18n, ready] = useTranslation('warehouse', { keyPrefix: 'create_warehouse' });
    let dataView: any = detail.step >= 3 ? [...detail.data_package] : detail.order_selected;
   
    return <WarehouseDetailPackingProductsProvider data={dataView}>
        <BaseListLocal
            // header={renderHeader(data?.step)}
            context={WarehouseDetailPackingProductsContext}
            renderItem={(item, index) => {
                if (detail.step == 5) {
                    return <ItemOrder item={item} key={index} />
                }
                return null;
            }
            }
            label={t('product') || ''}
        />
    </WarehouseDetailPackingProductsProvider>
})