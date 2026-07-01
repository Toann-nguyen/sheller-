import { INVENTORY_IMPORT_STATUS } from "core-model";
import { WarehouseDetailImportProductsContext, WarehouseDetailImportProductsProvider, useDetailImportWarehousesContext } from "core-modules";
import { observer } from "mobx-react";
import { useTranslation } from "react-i18next";
import { BaseListLocal } from "src/based/containers/base-list-local";
import { ItemTransportCode } from "../items-product/item-transport-code";


interface IProps {
}

export const ReferenceByTransportCode = observer((props: IProps) => {
    const [t, i18n, ready] = useTranslation('warehouse');
   const {detail} = useDetailImportWarehousesContext()
    const renderItem = (step, item, index, context) => {
        if (step !== INVENTORY_IMPORT_STATUS.STATUS_NEW) {
            return <ItemTransportCode key={index} index={index} item={item} context={context} />;
        }
        return null;
    };

    return (
        <WarehouseDetailImportProductsProvider data={detail.tramsport_code_list}>
            <BaseListLocal
                context={WarehouseDetailImportProductsContext}
                renderItem={(item, index) => renderItem(detail?.step, item, index, WarehouseDetailImportProductsContext)}
                label={t('product') || ''}
            />
        </WarehouseDetailImportProductsProvider>
    );
})