import { INVENTORY_EXPORT_STATUS } from "core-model";
import { WarehouseExportProductsContext, WarehouseExportProductsProvider, useCreateExportWarehousesContext } from "core-modules";
import { ExtenSaleOrderItem } from "core-server";
import { observer } from "mobx-react";
import { useEffect } from "react";
import { useTranslation } from "react-i18next";
import { BaseListLocal } from "src/based/containers/base-list-local";
import { ItemOrderExportPacking } from "src/modules/warehouse/components/export-warehouse/create-items/export-options/items/item-for-packing/item-ref-by-order";
import { ItemOrderExportPackingCheck } from "src/modules/warehouse/components/export-warehouse/create-items/export-options/items/item-for-packing/item-ref-by-order-check";
import { ItemOrderExportPackingDone } from "src/modules/warehouse/components/export-warehouse/create-items/export-options/items/item-for-packing/item-ref-by-order-done";
import { ItemProductInOrderExport } from "src/modules/warehouse/components/export-warehouse/create-items/export-options/items/item-for-product-view-mode/item-product-in-order";
import { ItemProductViewInOrderExport } from "src/modules/warehouse/components/export-warehouse/create-items/export-options/items/item-for-product-view-mode/item-product-in-order-checking";
import { UploadFilePacking } from "src/modules/warehouse/components/export-warehouse/create-items/upload-file-packing";
import { AddPackingContainer } from "./add-packing-container ";
import { ToolbarListCustomerCheck } from "./toolbar/toolbar-customer-check";

interface Iprops {
    checkValidateCallBack?: (calback: () => Promise<boolean>) => void;
}

export const ListExportPackingRefByOrder = observer(({ checkValidateCallBack }: Iprops) => {
    const { data } = useCreateExportWarehousesContext();
    const [t, i18n, ready] = useTranslation('warehouse', { keyPrefix: 'create_warehouse' });

    let dataView
    if (data.isShowOrder) {
        dataView = data.orders_selected
    } else {
        dataView = data.dataProducts
    }

    const renderHeader = (id) => {
        switch (id) {
            case 1:
                return null;
            case 2:
                return <UploadFilePacking />;
            default:
                return null;
        }
    };

    const renderItem = (step, item, index) => {
        if (step == INVENTORY_EXPORT_STATUS.STATUS_NEW) {
            return <ItemOrderExportPacking item={item} index={index} key={index} />
        }
        if (step == INVENTORY_EXPORT_STATUS.STATUS_IN_PROGRESS) {
            return <ItemOrderExportPackingCheck item={item} index={index} key={index} />
        }
        if (step == INVENTORY_EXPORT_STATUS.STATUS_FINISHED) {
            return <ItemOrderExportPackingDone item={item} index={index} key={index} />
        }
        return null
    }
    const renderProductView = (step, item, index) => {
        if (step == INVENTORY_EXPORT_STATUS.STATUS_NEW) {
            return <ItemProductInOrderExport item={item} index={index} key={index} />
        }
        if (step == INVENTORY_EXPORT_STATUS.STATUS_IN_PROGRESS) {
            return <ItemProductViewInOrderExport obj={item} index={index} key={index} />
        }
        if (step == INVENTORY_EXPORT_STATUS.STATUS_FINISHED) {
            return <ItemProductViewInOrderExport obj={item} index={index} key={index} />
        }
        return null
    }

    const checkMatchQuantity = (item: ExtenSaleOrderItem) => {
        let check = false
        if (item.real_qty_export && item.quantity) {
            check = item.real_qty_export?.every((real, index) => real.quantity == item.quantity![index].qty_ordered)
        }
        return check
    }

    const checkStep1 = async () => {
        let isCheck = true
        if (data.orders_selected.length == 0) {
            isCheck = false
        }
        data.orders_selected.forEach(bill => {
            bill.sales_order_items?.forEach(item => {
                item.errorMinLength = undefined
                if (item.quantity?.length == 0) {
                    isCheck = false
                    item.errorMinLength = "error_unit_compound"
                }
            })
        })
        return isCheck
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

    return (
        <WarehouseExportProductsProvider data={dataView}>
            <BaseListLocal
                header={renderHeader(data?.step)}
                headerTable={data.step === INVENTORY_EXPORT_STATUS.STATUS_IN_PROGRESS && data.isShowOrder && <ToolbarListCustomerCheck />}
                createItem={<AddPackingContainer context={WarehouseExportProductsContext} />}
                renderItem={(item, index) => {
                    if (data.isShowOrder) {
                        return renderItem(data.step, item, index)
                    } else {
                        return renderProductView(data.step, item, index)
                    }
                }}
                context={WarehouseExportProductsContext}
                label={t('package') || ''}
            />
        </WarehouseExportProductsProvider>
    )
})