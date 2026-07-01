import { WarehouseDetailExportProductsContext, WarehouseDetailExportProductsProvider, useDetailExportContext } from "core-modules";
import { observer } from "mobx-react";
import { useTranslation } from "react-i18next";
import { BaseListLocal } from "src/based/containers/base-list-local";
import { ItemOrderPacking } from "../items-detail-export-product/item-order-packing";

export const ListPackingRefByOrder = observer(() => {
    const { detail } = useDetailExportContext();
    const [t, i18n, ready] = useTranslation('warehouse', { keyPrefix: 'create_warehouse' });;

    const renderItem = (item, index) => {
        return <ItemOrderPacking item={item} index={index} key={index} />
    }

    return (
        <WarehouseDetailExportProductsProvider detail={detail.orders_selected}>
            <BaseListLocal
                renderItem={(item, index) => renderItem(item, index)}
                context={WarehouseDetailExportProductsContext}
                label={t('package') || ''}
            />
        </WarehouseDetailExportProductsProvider>
    )
})