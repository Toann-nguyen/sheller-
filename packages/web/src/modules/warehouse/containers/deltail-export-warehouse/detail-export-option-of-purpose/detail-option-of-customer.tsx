import classNames from "classnames";
import { currencyFormat } from "core-common";
import { useDetailExportContext } from "core-modules";
import { observer } from "mobx-react";
import moment from "moment";
import { useTranslation } from "react-i18next";
import { SelectCreatorCustomerWarehouseContainer } from "web-container";


interface Iprop {

}

export const DetailOptionOfCustomer = observer((props: Iprop) => {
    const [t, i18n, ready] = useTranslation('warehouse', { keyPrefix: 'create_warehouse' });
    const { detail } = useDetailExportContext();
    return (
        <div className="flex flex-col px-4">
            {/* chose customer  */}
            <div className="w-full ">
                <span className="font-medium text-md mb-[6px]">{t("customer")}</span>
                <SelectCreatorCustomerWarehouseContainer
                    label={t('select_customer') || ''}
                    placeholder={t('enter_customer_name') || ''}
                    item={detail.customer}
                    disabled
                />
            </div>
            {detail.customer && detail?.orders_selected &&
                <div>
                    <div className="px-2 mt-3">
                        <span className="font-medium">{t('order')}</span>
                    </div>
                    {detail?.orders_selected.map((order, index) =>
                        <div key={index} className={classNames(
                            "w-full p-2 flex flex-row items-center justify-between"
                        )}>
                            <div className="flex flex-row space-x-2">

                                <div className="flex flex-col justify-center">
                                    <span className="text-medium text-lmd">{order.code}</span>
                                    <span className="text-lxs font-normal">{t("order_create_at")}:{moment(order.created_at).format('DD/MM/YYYY')}</span>
                                </div>
                            </div>
                            <span className="text-lmd font-normal pr-2"> {currencyFormat(order.value_total)}</span>
                        </div>
                    )}
                </div>
            }
        </div>

    )
})