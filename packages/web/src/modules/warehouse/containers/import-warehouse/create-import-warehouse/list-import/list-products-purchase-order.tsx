import { INVENTORY_IMPORT_STATUS } from "core-model";
import { WarehouseImportProductsContext, WarehouseImportProductsProvider, useCreateImportWarehousesContext } from "core-modules";
import { observer } from "mobx-react";
import { useEffect } from "react";
import { useTranslation } from "react-i18next";
import { BaseListLocal } from "src/based/containers/base-list-local";
import { ItemProductInOrderBillStep1 } from "src/modules/warehouse/components/create-import-warehouse/items-product/item-product-in-order-bill-step-1";
import { ItemProductInOrderBillStep2 } from "src/modules/warehouse/components/create-import-warehouse/items-product/item-product-in-order-bill-step-2";
import { SubItemInPuchaseOrderBill } from "src/modules/warehouse/components/create-import-warehouse/items-product/items-at-prduct-view-mode/sub-item-in-puchase-order-bill";
import { AddProductContainer } from "../../import-products/add-product-container";
import { ImportFileProductHeader } from "../../import-products/import-file-product-header";
import { ToolbarProduct } from "../tool_bar/toolbar-product";
import { ToolbarProductCheck } from "../tool_bar/toolbar-product-check";

interface IProps {
    checkValidateCallBack?: (calback: () => Promise<boolean>) => void;
}

export const ListProductsPurchaseOrder = observer(({ checkValidateCallBack }: IProps) => {
    const [t, i18n, ready] = useTranslation('warehouse');
    const { data } = useCreateImportWarehousesContext();
    let dataView;
    if (data.isShowListView) {
        dataView = data.purchase_order_lists
    } else {
        dataView = data.getProductForProductViewMmode
    }

    const renderHeader = (id) => {
        switch (id) {
            case 1:
                return null;
            case 2:
                return <ImportFileProductHeader />;
            default:
                return null;
        }
    };

    const renderItem = (step, item, index, context) => {
        if (step === INVENTORY_IMPORT_STATUS.STATUS_NEW) {
            return <ItemProductInOrderBillStep1 key={index} index={index} item={item} context={context} />;
        }
        if (step !== INVENTORY_IMPORT_STATUS.STATUS_NEW) {
            return <ItemProductInOrderBillStep2 key={Math.random()} index={index} item={item} context={context} />;
        }
        return null;
    };

    const checkStep1 = async () => {
        let isCheck = true
        if (data.purchase_order_lists.length == 0) {
            isCheck = false
        }
        console.log('data.purchase_order_lists', data.purchase_order_lists)
        data.purchase_order_lists.forEach(bill => {
            bill.products?.forEach(product => {
                product.errorMinLength = undefined
                if (product.expected_quantity.length == 0) {
                    isCheck = false
                    product.errorMinLength = "error_unit_compound"
                }
                product.expected_quantity.forEach(item => {
                    item.error_price_min = undefined
                    item.error_qty_min = undefined
                    if (item.price == 0) {
                        isCheck = false
                        item.error_price_min = "error_price_min"
                    }
                    if (item.quantity == 0) {
                        isCheck = false
                        item.error_qty_min = "error_qty_min"
                    }
                })
            })
        })
        return isCheck
    }

    const checkStep2 = async () => {
        let isCheck = true
        data.purchase_order_lists?.forEach(bill => {
            bill.products?.forEach(product => {
                product.erorrQuality = undefined
                product.errorMinLength = undefined
                if (product.expected_quantity.length == 0) {
                    isCheck = false
                    product.errorMinLength = "error_unit_compound"
                }
                if (product.quality == "" || product.quality == null || product.quality == undefined) {
                    isCheck = false
                    product.erorrQuality = "eror_quality_enter"
                }
                product.real_quanity.forEach(item => {
                    item.error_price_min = undefined
                    item.error_qty_min = undefined
                    if (item.price == 0) {
                        isCheck = false
                        item.error_price_min = "error_price_min"
                    }
                    if (item.quantity == 0) {
                        isCheck = false
                        item.error_qty_min = "error_qty_min"
                    }
                })
            })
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
        <WarehouseImportProductsProvider data={dataView}>
            <BaseListLocal
                header={renderHeader(data?.step)}
                context={WarehouseImportProductsContext}
                headerTable={data.step == INVENTORY_IMPORT_STATUS.STATUS_IN_PROGRESS && data.isShowListView && <ToolbarProductCheck context={WarehouseImportProductsContext} />}
                renderItem={(item, index) => {
                    if (data.isShowListView) {
                        return renderItem(data?.step, item, index, WarehouseImportProductsContext)
                    }
                    if (!data.isShowListView) {
                        return <SubItemInPuchaseOrderBill key={index} item={item} />
                    }
                    return null
                }}
                createItem={
                    <AddProductContainer context={WarehouseImportProductsContext} />
                }
                renderToolbar={
                    data.step == INVENTORY_IMPORT_STATUS.STATUS_NEW && !data.onlyWithRefPurchaseOrderBill &&
                    <ToolbarProduct
                        warehouseId={data.warehouse.id}
                        context={WarehouseImportProductsContext}
                    />}

                label={t('label_order_warehouse') || ''}
            />
        </WarehouseImportProductsProvider>
    );
})