import { INVENTORY_IMPORT_STATUS } from "core-model";
import { WarehouseImportProductsContext, WarehouseImportProductsProvider, useCreateImportWarehousesContext } from "core-modules";
import { ProductImportExtends } from "core-server";
import { observer } from "mobx-react";
import { useEffect } from "react";
import { useTranslation } from "react-i18next";
import { BaseListLocal } from "src/based/containers/base-list-local";
import { ItemProductInBExportBillStep1 } from "src/modules/warehouse/components/create-import-warehouse/items-product/item-product-in-export-bill-step-1";
import { ItemProductInBExportBillStep2 } from "src/modules/warehouse/components/create-import-warehouse/items-product/item-product-in-export-bill-step-2";
import { ItemProductInBExportBillStep3 } from "src/modules/warehouse/components/create-import-warehouse/items-product/item-product-in-export-bill-step-3";
import { ItemProductViewModeStep1 } from "src/modules/warehouse/components/create-import-warehouse/items-product/items-at-prduct-view-mode/item-product-view-mode-step1";
import { ItemProductViewModeStep2 } from "src/modules/warehouse/components/create-import-warehouse/items-product/items-at-prduct-view-mode/item-product-view-mode-step2.";
import { AddProductContainer } from "../../import-products/add-product-container";
import { ImportFileProductHeader } from "../../import-products/import-file-product-header";
import { ToolbarProduct } from "../tool_bar/toolbar-product";
import { ToolbarProductCheck } from "../tool_bar/toolbar-product-check";


interface IProps {
    checkValidateCallBack?: (calback: () => Promise<boolean>) => void;
}
export const ListProductsTransition = observer(({ checkValidateCallBack }: IProps) => {
    const [t, i18n, ready] = useTranslation('warehouse');
    const { data } = useCreateImportWarehousesContext();

    let dataView;
    if (data.isShowListView) {
        dataView = data.export_list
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
            return <ItemProductInBExportBillStep1 key={index} index={index} item={item} context={context} />;
        }
        if (step === INVENTORY_IMPORT_STATUS.STATUS_IN_PROGRESS) {
            return <ItemProductInBExportBillStep2 key={index} index={index} item={item} context={context} />;
        }
        if (step === INVENTORY_IMPORT_STATUS.STATUS_FINISHED) {
            return <ItemProductInBExportBillStep3 key={index} index={index} item={item} context={context} />;
        }
        return null;
    };

    const renderProductView = (step, item, index) => {
        if (step == INVENTORY_IMPORT_STATUS.STATUS_NEW) {
            return <ItemProductViewModeStep1 item={item} index={index} key={index} />
        }
        if (step == INVENTORY_IMPORT_STATUS.STATUS_IN_PROGRESS) {
            return <ItemProductViewModeStep2 item={item} index={index} key={index} />
        }
        if (step == INVENTORY_IMPORT_STATUS.STATUS_FINISHED) {
            return <ItemProductViewModeStep2 item={item} index={index} key={index} />
        }
        return null
    }

    const checkMatchQuantity = (item: ProductImportExtends) => {
        let check = false
        if (item.real_quanity && item.expected_quantity) {
            check = item.real_quanity?.every((real, index) => real.quantity == item.expected_quantity![index].quantity)
        }
        return check
    }

    const checkStep1 = async () => {
        let isCheck = true
        if (data.export_list && data.export_list?.length == 0) {
            isCheck = false
        }
        data.export_list?.forEach(bill => {
            bill.products?.forEach(item => {
                item.errorMinLength = undefined
                if (item.expected_quantity?.length == 0) {
                    isCheck = false
                    item.errorMinLength = "error_unit_compound"
                }
            })
        })
        return isCheck
    }

    const checkStep2 = async () => {
        let isCheck = true
        data.export_list?.forEach(bill => {
            bill.products?.forEach(item => {
                item.errorNotMatchQuantity = undefined
                item.erorrQuality = undefined
                if (!checkMatchQuantity(item)) {
                    isCheck = false
                    item.errorNotMatchQuantity = "error_not_match_quantity"
                }
                if (item.quality == "" || item.quality == null || item.quality == undefined) {
                    isCheck = false
                    item.erorrQuality = "eror_quality_enter"
                }
            })
        })
        return isCheck
    }

    const onCheck = async () => {
        if (data.step == INVENTORY_IMPORT_STATUS.STATUS_NEW) {
            return await checkStep1();
        }
        if (data.step == INVENTORY_IMPORT_STATUS.STATUS_IN_PROGRESS) {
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
                        return renderProductView(data.step, item, index)
                    }
                    return null
                }}
                createItem={
                    data?.step === INVENTORY_IMPORT_STATUS.STATUS_NEW && (
                        <AddProductContainer context={WarehouseImportProductsContext}
                            hideButton
                        />
                    )
                }
                renderToolbar={
                    data.step == INVENTORY_IMPORT_STATUS.STATUS_NEW && !data.onlyWithRefExportBill && data.export_list && data.export_list?.length > 0 &&
                    <ToolbarProduct
                        warehouseId={data.warehouse.id}
                        context={WarehouseImportProductsContext}
                    />}
                label={t('label_order_warehouse') || ''}
            />
        </WarehouseImportProductsProvider>
    );
})