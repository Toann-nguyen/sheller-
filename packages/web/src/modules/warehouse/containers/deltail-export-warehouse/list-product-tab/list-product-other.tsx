import { WarehouseDetailExportProductsContext, WarehouseDetailExportProductsProvider, useDetailExportContext } from "core-modules";
import { observer } from "mobx-react";
import { useTranslation } from "react-i18next";
import { BaseListLocal } from "src/based/containers/base-list-local";
import { ItemProductFixOtherExportDone } from "src/modules/warehouse/components/export-warehouse/create-items/export-options/items/item -for-fix-other/item-product-fix-other-done";



export const ListDetailExportProductFixOther = observer(() => {
    const { detail, } = useDetailExportContext();
    const [t, i18n, ready] = useTranslation('warehouse', { keyPrefix: 'create_warehouse' });
    const renderItem = ( item, index) => {
            // return <ItemProductOther key={index} item={item} index={index} />
            return <ItemProductFixOtherExportDone key={index} item={item} index={index} />
    }
    return <WarehouseDetailExportProductsProvider detail={detail.products}>
        <BaseListLocal
            context={WarehouseDetailExportProductsContext}
            renderItem={(item, index) => renderItem( item, index)}
            label={t('product') || ''}
        />
    </WarehouseDetailExportProductsProvider>
})