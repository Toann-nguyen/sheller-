import { useCreateExportWarehousesContext } from "core-modules";
import { observer } from "mobx-react";
import { useEffect } from "react";
import { useTranslation } from "react-i18next";
import { SelectCreatorCustomerWarehouseContainer } from "web-container";
import { OrderOfCustomer } from "../list-order/order-of-customer";

interface Iprop {
    checkValidateCallBack?: (calback: () => Promise<boolean>) => void;
    clearErrorCallBack?: boolean;
}

export const OptionOfCustomer = observer((props: Iprop) => {
    const [t, i18n, ready] = useTranslation('warehouse', { keyPrefix: 'create_warehouse' });
    const { data } = useCreateExportWarehousesContext();

    useEffect(() => {
        if (!data.customer || data.orders_selected.length == 0)
            props.checkValidateCallBack && props.checkValidateCallBack(async () => { return false });
        else
            props.checkValidateCallBack && props.checkValidateCallBack(async () => { return true });
    }, [data.customer, data.orders_selected])

    return (
        <div className="flex flex-col px-4">
            {/* chose customer  */}
            <div className="w-full ">
                <span className="font-medium text-md mb-[6px]">{t("customer")}</span>
                <SelectCreatorCustomerWarehouseContainer
                    label={t('select_customer') || ''}
                    placeholder={t('enter_customer_name') || ''}
                    onSelect={(item, type) => {
                        data.customer = item;
                        data.customer_switch_type = type
                    }}
                    item={data.customer}
                    disabled={data.step != 1}
                />
                {data.isCheckValidate && !data.customer && <span className=' font-normal text-lsm text-red-300'>{t("error_eport_cutomer_not_choose")}</span>}
            </div>
            {/* render item  */}
            {data.customer && <div className="w-full border-t-[1px] mt-4">
                <OrderOfCustomer
                    customerType={data.customer_switch_type}
                />
            </div>}
            {data.isCheckValidate && data.customer && data.orders_selected.length == 0 && <span className=' font-normal text-lsm text-red-300'>{t("error_select_order_of_customer")}</span>}
        </div>

    )
})