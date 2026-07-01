import { useDetailImportWarehousesContext } from "core-modules";
import { observer } from "mobx-react";
import { useTranslation } from "react-i18next";
import { SelectCreatorShippingPartnerWarehouseContainer } from "web-container";
import { DetailImportReferenceOptions } from "./reference-option";

interface Iprops {

}

export const DetailImportReturnByShippingVendor = observer((props: Iprops) => {
    const [t, i18n, ready] = useTranslation('warehouse', { keyPrefix: 'create_warehouse' });
    const { detail } = useDetailImportWarehousesContext()

    return (
        <div className="w-full">
            <SelectCreatorShippingPartnerWarehouseContainer
                label={t('choose_shipping_partner') || ''}
                placeholder={t('enter_shipping_partner_name') || ''}
                value={detail.return_by_shipping_vendor_info}
                disabled
            />


            {detail.return_by_shipping_vendor_id &&
                <DetailImportReferenceOptions />
            }
        </div>
    )
})