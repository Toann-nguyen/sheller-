import { WarehousePackingReqProductsContext, WarehousePackingReqProductsProvider, useCreatePackingRequirementsgWarehousesContext } from "core-modules";
import { observer } from "mobx-react";
import { useTranslation } from "react-i18next";
import { BaseListLocal } from "src/based/containers/base-list-local";
import { ItemProductCreatePackingReq } from "src/modules/warehouse/components/packing-requirements/item-product-create-packing-req";
import { AddProductContainer } from "src/modules/warehouse/components/warehouse-packing/create-warehouse-packing/item-packing-in-combo/add-product-container";
import { ToolbarProduct } from "../list-tab/toolbar-new-product";


export const ListItemCreatePackingReqNewProduct = observer(() => {
    const { data, } = useCreatePackingRequirementsgWarehousesContext();
    const [t, i18n, ready] = useTranslation('warehouse', { keyPrefix: 'create_warehouse' });
    return <WarehousePackingReqProductsProvider
        data={data.items}
    >
        <BaseListLocal
            context={WarehousePackingReqProductsContext}
            renderToolbar={<ToolbarProduct context={WarehousePackingReqProductsContext} />}
            renderItem={(item, index) => {
                return <ItemProductCreatePackingReq item={item} key={index}
                    context={WarehousePackingReqProductsContext}
                />
            }
            }
            label={t('product') || ''}
            createItem={
                <AddProductContainer context={WarehousePackingReqProductsContext} />
            }
        />
    </WarehousePackingReqProductsProvider>
})