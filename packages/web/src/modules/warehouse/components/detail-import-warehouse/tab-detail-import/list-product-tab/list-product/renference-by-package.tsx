import { INVENTORY_IMPORT_STATUS } from "core-model";
import { WarehouseDetailImportProductsContext, WarehouseDetailImportProductsProvider, useDetailImportWarehousesContext } from "core-modules";
import { observer } from "mobx-react";
import { useTranslation } from "react-i18next";
import { BaseListLocal } from "src/based/containers/base-list-local";
import { ItemPackage } from "../items-product/item-package";

interface IProps {
}

export const ReferenceByPackage = observer((props: IProps) => {
    const [t, i18n, ready] = useTranslation('warehouse');
    const {detail} = useDetailImportWarehousesContext();

    let dataView;
    if (detail.isShowListView) {
        dataView = detail.package_list
    } else {
        dataView = detail.getProductForProductViewMmode
    }

    const renderItem = (step, item, index, context) => {
        if (step !== INVENTORY_IMPORT_STATUS.STATUS_NEW) {
            return <ItemPackage key={index} index={index} item={item} context={context} />;
        }
        return null;
    };

    return (
        <WarehouseDetailImportProductsProvider data={dataView}>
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