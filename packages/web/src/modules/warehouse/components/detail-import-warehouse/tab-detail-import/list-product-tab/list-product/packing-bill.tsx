import { INVENTORY_IMPORT_STATUS } from "core-model";
import { WarehouseDetailImportProductsContext, WarehouseDetailImportProductsProvider, useDetailImportWarehousesContext } from "core-modules";
import { observer } from "mobx-react";
import { useTranslation } from "react-i18next";
import { BaseListLocal } from "src/based/containers/base-list-local";
import { ItemGroupProductDone } from "src/modules/warehouse/components/create-import-warehouse/items-product/item-group-product-in-packing-bill-step-3";


interface IProps {
}

export const PackingBill = observer((props: IProps) => {
    const [t, i18n, ready] = useTranslation('warehouse');
    const { detail } = useDetailImportWarehousesContext();
    const renderItem = (step, item, index, context) => {
        if (step !== INVENTORY_IMPORT_STATUS.STATUS_NEW) {
            return <ItemGroupProductDone key={index} index={index} item={item} />
        }
        return null;
    };

    
    return (
        <WarehouseDetailImportProductsProvider data={detail.packing_bill_list}>
            <BaseListLocal
                context={WarehouseDetailImportProductsContext}
                renderItem={(item, index) => {
                    return renderItem(detail?.step, item, index, WarehouseDetailImportProductsContext)
                }}
                label={t('product') || ''}
            />
        </WarehouseDetailImportProductsProvider>
    );
})