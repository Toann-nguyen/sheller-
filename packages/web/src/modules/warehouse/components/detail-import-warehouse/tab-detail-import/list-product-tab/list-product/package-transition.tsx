import { INVENTORY_IMPORT_STATUS } from "core-model";
import { WarehouseDetailImportProductsContext, WarehouseDetailImportProductsProvider, useDetailImportWarehousesContext } from "core-modules";
import { observer } from "mobx-react";
import { useTranslation } from "react-i18next";
import { BaseListLocal } from "src/based/containers/base-list-local";
import { ItemPackageInPackingBillStep3 } from "src/modules/warehouse/components/create-import-warehouse/items-product/item-package-in-packing-bill-step-3";


interface IProps {
}

export const DetailPackageTransition = observer(({  }: IProps) => {
    const [t, i18n, ready] = useTranslation('warehouse');
    const { detail } = useDetailImportWarehousesContext()
    const renderItem = (step, item, index, context) => {
        // if (step === INVENTORY_IMPORT_STATUS.STATUS_IN_PROGRESS) {
        //     return <ItemPackageInPackingBillStep2 key={index} index={index} item={item} context={context} />;
        // }
        if (step === INVENTORY_IMPORT_STATUS.STATUS_FINISHED) {
            return <ItemPackageInPackingBillStep3 key={index} index={index} item={item} context={context} />;
        }
        return null;
    };

    let dataView;
    if (detail.isShowListView) {
        dataView = detail.export_list
    } else {
        dataView = detail.getpackageForProductViewMode
    }

    return (
        <WarehouseDetailImportProductsProvider data={dataView}>
            <BaseListLocal
                context={WarehouseDetailImportProductsContext}
                renderItem={(item, index) => {
                    if (detail.isShowListView) {
                        return renderItem(detail?.step, item, index, WarehouseDetailImportProductsContext)
                    }
                    // if (!detail.isShowListView) {
                    //     return <ItemPackageViewMode key={index} index={index} item={item} parent={item} />
                    // }
                    return null
                }}

                // renderToolbar={
                //     data.step == INVENTORY_IMPORT_STATUS.STATUS_NEW && !data.onlyWithRefPackingBill && data.export_list && data.export_list.length > 0 && <ToolbarPackage
                //         context={WarehouseImportProductsContext}
                //     />}
                label={t('product') || ''}
            />
        </WarehouseDetailImportProductsProvider>
    );
})