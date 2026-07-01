import { useCreateExportWarehousesContext } from "core-modules";
import { EXPORT_TYPE_OPTION } from "core-server";
import { observer } from "mobx-react";
import { useTranslation } from "react-i18next";
import { ItemChip2 } from "web-components";

interface Iprops {
    disabled?: boolean
}

export const ExportForCustomer = observer(({ disabled }: Iprops) => {
    const [t, i18n, ready] = useTranslation('warehouse', { keyPrefix: 'create_warehouse' });
    const { data } = useCreateExportWarehousesContext()
    return (
        <div className='flex flex-row gap-2 my-1 mb-2'>
            <ItemChip2
                textClassName="text-gray-[300]"
                disabled={disabled ? disabled : data.step != 1}
                label={t("customer")}
                checked={data.option_type === EXPORT_TYPE_OPTION.CUSTOMER}
                onChange={() => { data.option_type = EXPORT_TYPE_OPTION.CUSTOMER }} />
            <ItemChip2
                disabled={disabled ? disabled : data.step != 1}
                checked={data.option_type === EXPORT_TYPE_OPTION.SHIPPING}
                label={t("shipping_partner")}
                onChange={() => { data.option_type = EXPORT_TYPE_OPTION.SHIPPING }} />
        </div>
    )
})