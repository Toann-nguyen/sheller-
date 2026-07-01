import { INVENTORY_IMPORT_STATUS } from "core-model";
import { useDetailImportWarehousesContext } from "core-modules";
import { observer } from "mobx-react";
import { useTranslation } from "react-i18next";
import { SelectCreatorCustomerWarehouseContainer } from "web-container";
import { DetailImportReferenceOptions } from "./reference-option";

interface Iprops {

}

export const DetailImportReturnByCustomer = observer((props: Iprops) => {
    const [t, i18n, ready] = useTranslation('warehouse', { keyPrefix: 'create_warehouse' });
    const { detail } = useDetailImportWarehousesContext();

    return (
        <div className="w-full">
            <SelectCreatorCustomerWarehouseContainer
                label={t('select_customer') || ''}
                id={detail.return_by_customer_id}
                disabled={detail.step != INVENTORY_IMPORT_STATUS.STATUS_NEW}
            />
            {detail.return_by_customer_id &&
                <DetailImportReferenceOptions />
            }
        </div>
    )
})