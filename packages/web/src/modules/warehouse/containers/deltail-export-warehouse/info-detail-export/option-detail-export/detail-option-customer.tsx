import { useDetailExportContext } from "core-modules";
import { EXPORT_TYPE_OPTION } from "core-server";
import { observer } from "mobx-react";
import { useTranslation } from "react-i18next";
import { ItemChip2 } from "web-components";

export const DetailExportForCustomer = observer(() => {
    const [t, i18n, ready] = useTranslation('warehouse', { keyPrefix: 'create_warehouse' });
    const { detail } = useDetailExportContext()
    return (
        <div className='flex flex-row gap-2 my-1 mb-2'>
            <ItemChip2
                disabled
                label={t("customer")}
                checked={detail.option_type === EXPORT_TYPE_OPTION.CUSTOMER} />
            <ItemChip2
                disabled
                checked={detail.option_type === EXPORT_TYPE_OPTION.SHIPPING}
                label={t("shipping_partner")} />
        </div>
    )
})