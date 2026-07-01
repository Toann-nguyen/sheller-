import { INVENTORY_IMPORT_STATUS } from "core-model";
import { WarehouseDetailImportProductsContext, WarehouseDetailImportProductsProvider, useDetailImportWarehousesContext } from "core-modules";
import { observer } from "mobx-react";
import { useTranslation } from "react-i18next";
import { BaseListLocal } from "src/based/containers/base-list-local";
import { ItemExportBill } from "../items-product/item-export-bill";

interface IProps {
}

export const DetailProductsTransition = observer((props: IProps) => {
    const [t, i18n, ready] = useTranslation('warehouse');
    const { detail } = useDetailImportWarehousesContext()

    let dataView;
    if (detail.isShowListView) {
        dataView = detail.export_list
    } else {
        dataView = detail.getProductForProductViewMmode
    }


    const renderItem = (step, item, index, context) => {
        if (step !== INVENTORY_IMPORT_STATUS.STATUS_NEW) {
             return <ItemExportBill key={index} index={index} item={item} context={context} />;
        }
        return null;
    };

    return (
        <WarehouseDetailImportProductsProvider data={dataView}>
            <BaseListLocal
                context={WarehouseDetailImportProductsContext}
                renderItem={(item, index) => {
                    // if (detail.isShowListView) {
                        return renderItem(detail?.step, item, index, WarehouseDetailImportProductsContext)
                    // }
                    // if (!detail.isShowListView) {
                    //     return <SubItemInExportBillStep1 parent={undefined} key={index} item={item} />
                    // }
                    return null
                }}
                label={t('label_order_warehouse') || ''}
            />
        </WarehouseDetailImportProductsProvider>
    );
})