import { INVENTORY_IMPORT_STATUS } from "core-model";
import { WarehouseDetailImportProductsContext, WarehouseDetailImportProductsProvider, useDetailImportWarehousesContext } from "core-modules";
import { observer } from "mobx-react";
import { useTranslation } from "react-i18next";
import { BaseListLocal } from "src/based/containers/base-list-local";
import { ItemRefExportBillAtRollbackStep2 } from "src/modules/warehouse/components/create-import-warehouse/items-product/item-ref-export-bill-at-rollback-step2";


interface IProps {
}

export const ReferenceByExportBill = observer((props: IProps) => {
    const [t, i18n, ready] = useTranslation('warehouse');
    const {detail} = useDetailImportWarehousesContext();
    let dataView;
    if (detail.isShowListView) {
        dataView = detail.rollback_ref_export_list
    } else {
        dataView = detail.getProductForProductViewMmode
    }

    const renderItem = (step, item, index, context) => {
        if (step !== INVENTORY_IMPORT_STATUS.STATUS_NEW) {
            return <ItemRefExportBillAtRollbackStep2 key={index} index={index} item={item} context={context} />;
        }
        return null;
    };

    // const renderProductItem = (step, item, index, context) => {
    //     if (step === INVENTORY_IMPORT_STATUS.STATUS_NEW) {
    //         return <SubItemInReffectBillStep1 key={index} index={index} item={item} context={context} />;
    //     }
    //     if (step !== INVENTORY_IMPORT_STATUS.STATUS_NEW) {
    //         return <SubItemInReffectBillStep2 key={index} index={index} item={item} />;
    //     }
    //     return null;
    // };

    return (
        <WarehouseDetailImportProductsProvider data={dataView}>
            <BaseListLocal
                context={WarehouseDetailImportProductsContext}
                renderItem={(item, index) => {
                    // if (detail.isShowListView) {
                        return renderItem(detail?.step, item, index, WarehouseDetailImportProductsContext)
                    // }
                    // if (!detail.isShowListView) {
                    //     return renderProductItem(detail?.step, item, index, WarehouseDetailImportProductsContext)
                    // }
                    // return null
                }}
                label={t('product') || ''}
            />
        </WarehouseDetailImportProductsProvider>
    );
})