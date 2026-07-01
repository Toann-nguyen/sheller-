import { WarehouseDetailReqPackingProductsContext, WarehouseDetailReqPackingProductsProvider, useDetailRequestPackingsgWarehousesContext } from "core-modules";
import { observer } from "mobx-react";
import { useTranslation } from "react-i18next";
import { BaseListLocal } from "src/based/containers/base-list-local";
import { ItemReqPacking } from "./items/item-req-packing";

export const ListRequestPacking = observer(() => {
    const { detail } = useDetailRequestPackingsgWarehousesContext()
    const [t, i18n, ready] = useTranslation('warehouse', { keyPrefix: 'create_warehouse' });

    return <WarehouseDetailReqPackingProductsProvider
        data={detail.items}
    >
        <BaseListLocal
            context={WarehouseDetailReqPackingProductsContext}
            renderItem={(item, index) => {
                return <ItemReqPacking item={item} key={index} />
            }
            }
            label={t('product') || ''}
        />
    </WarehouseDetailReqPackingProductsProvider>
})