import { WarehouseDetailExportProductsContext, WarehouseDetailExportProductsProvider, useDetailExportContext } from "core-modules";
import { observer } from "mobx-react";
import { useTranslation } from "react-i18next";
import { BaseListLocal } from "src/based/containers/base-list-local";
import { ItemProductTransition } from "../items-detail-export-product/item-product-transition";

export const ListProductTransition = observer(() => {
    const { detail, } = useDetailExportContext();
    const [t, i18n, ready] = useTranslation('warehouse', { keyPrefix: 'create_warehouse' });

    return <WarehouseDetailExportProductsProvider detail={detail.data_transfer}>
        <BaseListLocal
            context={WarehouseDetailExportProductsContext}
            renderItem={(item, index) => {
                return <ItemProductTransition key={index} item={item} index={index} />
            }
            }
            label={t('product') || ''}

        />
    </WarehouseDetailExportProductsProvider>
})