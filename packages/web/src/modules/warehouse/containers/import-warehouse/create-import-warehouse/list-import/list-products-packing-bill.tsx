import { INVENTORY_IMPORT_STATUS } from "core-model";
import { WarehouseImportProductsContext, WarehouseImportProductsProvider, useCreateImportWarehousesContext } from "core-modules";
import { ProductImportExtends } from "core-server";
import { observer } from "mobx-react";
import { useEffect } from "react";
import { useTranslation } from "react-i18next";
import { BaseListLocal } from "src/based/containers/base-list-local";
import { ItemGroupProductUnCheck } from "src/modules/warehouse/components/create-import-warehouse/items-product/item-group-product-in-packing-bill-step-1";
import { ItemGroupProductCheck } from "src/modules/warehouse/components/create-import-warehouse/items-product/item-group-product-in-packing-bill-step-2";
import { ItemGroupProductDone } from "src/modules/warehouse/components/create-import-warehouse/items-product/item-group-product-in-packing-bill-step-3";
import { ItemProductViewModeStep1 } from "src/modules/warehouse/components/create-import-warehouse/items-product/items-at-prduct-view-mode/item-product-view-mode-step1";
import { ItemProductViewModeStep2 } from "src/modules/warehouse/components/create-import-warehouse/items-product/items-at-prduct-view-mode/item-product-view-mode-step2.";
import { AddProductContainer } from "../../import-products/add-product-container";
import { ImportFileProductHeader } from "../../import-products/import-file-product-header";
import { TabProductHeaderContainer } from "../../import-products/tab-product-header";
import { ToolbarProduct } from "../tool_bar/toolbar-product";
import { ToolbarProductCheck } from "../tool_bar/toolbar-product-check";


interface IProps {
    checkValidateCallBack?: (calback: () => Promise<boolean>) => void;
}

export const ListProductPackingBill = observer(({ checkValidateCallBack }: IProps) => {
    const [t, i18n, ready] = useTranslation('warehouse');
    const { data } = useCreateImportWarehousesContext();

    const renderHeader = (id) => {
        switch (id) {
            case 1:
                return null;
            case 2:
                return <ImportFileProductHeader />;
            case 3:
                return <ImportFileProductHeader />;
            default:
                return <TabProductHeaderContainer />;
        }
    };

    const renderItem = (step, item, index, context) => {
        if (step === INVENTORY_IMPORT_STATUS.STATUS_NEW) {
            return <ItemGroupProductUnCheck key={index} index={index} item={item} />;
        }
        if (step === INVENTORY_IMPORT_STATUS.STATUS_IN_PROGRESS) {
            return <ItemGroupProductCheck key={index} index={index} item={item} />;
        }
        if (step === INVENTORY_IMPORT_STATUS.STATUS_FINISHED) {
            return <ItemGroupProductDone key={index} index={index} item={item} />;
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

    let dataView;
    if (data.isShowListView) {
        dataView = data.packing_bill_list
    } else {
        dataView = data.getProductForProductViewMmode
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
        if (data.packing_bill_list && data.packing_bill_list?.length == 0) {
            isCheck = false
        }
        data.packing_bill_list?.forEach(bill => {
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
        data.packing_bill_list?.forEach(bill => {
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
                    data.step == INVENTORY_IMPORT_STATUS.STATUS_NEW && !data.onlyWithRefPackingBill && data.packing_bill_list && data.packing_bill_list.length > 0 && <ToolbarProduct
                        context={WarehouseImportProductsContext}
                        warehouseId={data.warehouse.id}
                    />}
                label={t('product') || ''}
            />
        </WarehouseImportProductsProvider>
    );
})