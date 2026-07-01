import { WarehouseDetailExportProductsContext, WarehouseDetailExportProductsProvider, useDetailExportContext } from "core-modules";
import { observer } from "mobx-react";
import { useTranslation } from "react-i18next";
import { BaseListLocal } from "src/based/containers/base-list-local";
import { ItemRefByRequestPacking } from "../items-detail-export-product/item-ref-by-request-packing";

export const ListPackingRefByReqPackingBill = observer(() => {
    const { detail } = useDetailExportContext()
    const [t, i18n, ready] = useTranslation('warehouse', { keyPrefix: 'create_warehouse' });

    const renderItem = (item, index) => {
        return <ItemRefByRequestPacking item={item} index={index} key={index} />
    }

    return (
        <WarehouseDetailExportProductsProvider detail={detail.data_request_packing}>
            <BaseListLocal
                renderItem={(item, index) => renderItem(item, index)}
                context={WarehouseDetailExportProductsContext}
                label={t('package') || ''}
            />
        </WarehouseDetailExportProductsProvider>
    )
})