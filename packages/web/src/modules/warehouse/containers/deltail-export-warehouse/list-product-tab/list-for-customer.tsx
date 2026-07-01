import { WarehouseDetailExportProductsContext, WarehouseDetailExportProductsProvider, useDetailExportContext } from "core-modules";
import { observer } from "mobx-react";
import { useTranslation } from "react-i18next";
import { BaseListLocal } from "src/based/containers/base-list-local";

import { currencyFormat } from "core-common";
import { ItemOrderCustomer } from "../items-detail-export-product/item-order-customer";

export const ListForCustomer = observer(() => {
    const { detail } = useDetailExportContext()
    const [t, i18n, ready] = useTranslation('warehouse', { keyPrefix: 'create_warehouse' });
    let total_payment = detail.orders_selected.map(x => x.value_total!).reduce((partialSum, a) => partialSum + a, 0);
    let dataView: any = detail.orders_selected;
    if (!detail.isShowOrder) {
        dataView = detail.dataProducts;
    }
    return <div className="w-full">
        <WarehouseDetailExportProductsProvider detail={dataView}>
            <BaseListLocal
                context={WarehouseDetailExportProductsContext}
                renderItem={(item, index) => {
                    return <ItemOrderCustomer item={item} index={index} key={index} />
                }
                }
                label={t('product') || ''}
            />
        </WarehouseDetailExportProductsProvider>
        {detail.orders_selected.length > 0 &&
            < div className="flex flex-row space-x-20 justify-end py-2 font-medium text-lg px-3">
                <span>{t("total_bill")}</span>
                <span>{currencyFormat(total_payment)}</span>
            </div>
        }
    </div >
})