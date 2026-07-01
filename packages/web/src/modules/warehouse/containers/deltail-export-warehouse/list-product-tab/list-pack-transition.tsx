import { INVENTORY_EXPORT_STATUS } from "core-model";
import { WarehouseDetailExportProductsContext, WarehouseDetailExportProductsProvider, useDetailExportContext } from "core-modules";
import { observer } from "mobx-react";
import { useTranslation } from "react-i18next";
import { BaseListLocal } from "src/based/containers/base-list-local";
import { ItemPackageTransition } from "../items-detail-export-product/item-package-transition";
import { ItemPackageTransitionStep2 } from "../items-detail-export-product/item-package-transition-step2";

export const ListPackTransition = observer(() => {
    const { detail } = useDetailExportContext()
    const [t, i18n, ready] = useTranslation('warehouse', { keyPrefix: 'create_warehouse' });
    const renderItem = (step, item, index) => {
        if (step == INVENTORY_EXPORT_STATUS.STATUS_IN_PROGRESS) {
            return <ItemPackageTransitionStep2 key={Math.random()} item={item} index={index} />
        }
        if (step == INVENTORY_EXPORT_STATUS.STATUS_FINISHED) {
            return <ItemPackageTransition item={item} index={index} />
        }
        return null
    }
    return (
        <WarehouseDetailExportProductsProvider detail={detail.data_transfer}>
            <BaseListLocal
                renderItem={(item, index) => renderItem(detail.step, item, index)}
                context={WarehouseDetailExportProductsContext}
                label={t('package') || ''}
            />
        </WarehouseDetailExportProductsProvider>
    )
})