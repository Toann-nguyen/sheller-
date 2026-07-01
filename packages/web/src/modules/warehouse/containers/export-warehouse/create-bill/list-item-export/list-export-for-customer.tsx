import { currencyFormat } from "core-common";
import { WarehouseExportProductsContext, WarehouseExportProductsProvider, useCreateExportWarehousesContext } from "core-modules";
import { observer } from "mobx-react";
import { useTranslation } from "react-i18next";
import { BaseListLocal } from "src/based/containers/base-list-local";

import { INVENTORY_EXPORT_STATUS } from "core-model";
import { ExtenSaleOrderItem } from "core-server";
import { useEffect } from "react";
import { ItemOrderExport } from "src/modules/warehouse/components/export-warehouse/create-items/export-options/items/item-for-customer/item-order";
import { ItemOrderCheckingExport } from "src/modules/warehouse/components/export-warehouse/create-items/export-options/items/item-for-customer/item-order-checking";
import { ItemOrderExportDone } from "src/modules/warehouse/components/export-warehouse/create-items/export-options/items/item-for-customer/item-order-done";
import { ItemProductInOrderExport } from "src/modules/warehouse/components/export-warehouse/create-items/export-options/items/item-for-product-view-mode/item-product-in-order";
import { ItemProductViewInOrderExport } from "src/modules/warehouse/components/export-warehouse/create-items/export-options/items/item-for-product-view-mode/item-product-in-order-checking";
import { ToolbarListCustomerCheck } from "./toolbar/toolbar-customer-check";
interface Iprops {
    checkValidateCallBack?: (calback: () => Promise<boolean>) => void;
}

export const ListExportForCustomer = observer(({ checkValidateCallBack }: Iprops) => {
    const { data } = useCreateExportWarehousesContext();
    const [t, i18n, ready] = useTranslation('warehouse', { keyPrefix: 'create_warehouse' });

    let dataView;
    if (!data.isShowOrder) {
        dataView = data.dataProducts;
    } else {
        dataView = data.orders_selected;
    }

    const checkStep1 = async () => {
        let isCheck = true
        if (data.orders_selected.length == 0) {
            isCheck = false
        }
        return isCheck
    }

    const checkMatchQuantity = (item: ExtenSaleOrderItem) => {
        let check = false
        if (item.real_qty_export && item.quantity) {
            check = item.real_qty_export?.every((real, index) => real.quantity == item.quantity![index].qty_ordered)
        }
        return check
    }

    const checkStep2 = async () => {
        let isCheck = true
        data.orders_selected.forEach(bill => {
            bill.sales_order_items?.forEach(item => {
                item.errorNotMatchQuantity = undefined
                item.erorrQuality = undefined
                if (item.real_qty_export?.map(x => x.quantity).reduce((partialSum, a) => partialSum! + a!, 0) === 0) {
                    isCheck = false
                    item.errorNotMatchQuantity = "error_enter_export_quantity"
                }
                if (item.quality_export == "" || item.quality_export == null || item.quality_export == undefined) {
                    isCheck = false
                    item.erorrQuality = "eror_quality_enter"
                }
            })
        })

        data.dataProducts.forEach((item) => {
            let result = data.quantityInWarehouse.find(x => x.product_id == item.product_id);
            if (!result) {
                isCheck = false;
            } else {
                if (result.qty < item.quantityChildUnit?.qty!) {
                    isCheck = false;
                }
            }
        })
        return isCheck
    }

    const onCheck = async () => {
        if (data.step == 1) {
            return await checkStep1();
        }
        if (data.step == 2) {
            return await checkStep2();
        }
        return false
    }

    useEffect(() => {
        checkValidateCallBack && checkValidateCallBack(onCheck)
    }, [data.step])


    return <div className="w-full">
        <WarehouseExportProductsProvider data={dataView}>
            <BaseListLocal
                // header={renderHeader(data?.step)}
                context={WarehouseExportProductsContext}
                headerTable={data.step === 2 && data.isShowOrder && <ToolbarListCustomerCheck />}
                // headerTable={renderHeaderTable(data?.step)}
                renderItem={(item, index) => {
                    if (data.step === 1) {
                        if (data.isShowOrder) {
                            return <ItemOrderExport item={item} index={index} key={index} />
                        }
                        if (!data.isShowOrder) {
                            return <ItemProductInOrderExport item={item} index={index} key={index} />
                        }
                    }
                    if (data.step === 2) {
                        if (data.isShowOrder)
                            return <ItemOrderCheckingExport item={item} index={index} key={index} />
                        else
                            return <ItemProductViewInOrderExport obj={item} index={index} key={index} />
                    }
                    if (data.step === 3) {
                        if (data.isShowOrder)
                            return <ItemOrderExportDone item={item} index={index} key={index} />
                        else
                            return <ItemProductViewInOrderExport obj={item} index={index} key={index} />
                    }
                    return null;
                }
                }
                label={t('product') || ''}
            />
        </WarehouseExportProductsProvider>
        {data.orders_selected.length > 0 && data.step != INVENTORY_EXPORT_STATUS.STATUS_IN_PROGRESS &&
            < div className="flex flex-row space-x-20 justify-end py-2 font-medium text-lg px-3">
                <span>{t("total_bill")}</span>
                <span>{currencyFormat(data.TotalPayment)}</span>
            </div>
        }
    </div >
})