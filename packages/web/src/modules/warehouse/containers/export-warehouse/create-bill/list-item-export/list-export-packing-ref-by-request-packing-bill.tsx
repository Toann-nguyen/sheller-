import { INVENTORY_EXPORT_STATUS } from "core-model";
import { WarehouseExportProductsContext, WarehouseExportProductsProvider, useCreateExportWarehousesContext } from "core-modules";
import { ProductExportExtends } from "core-server";
import { observer } from "mobx-react";
import { useEffect } from "react";
import { useTranslation } from "react-i18next";
import { BaseListLocal } from "src/based/containers/base-list-local";
import { ItemRefByRequestPacking } from "src/modules/warehouse/components/export-warehouse/create-items/export-options/items/item-for-packing/item-ref-by-request-packing";
import { ItemRefByRequestPackingCheck } from "src/modules/warehouse/components/export-warehouse/create-items/export-options/items/item-for-packing/item-ref-by-request-packing-check";
import { ItemRefByRequestPackingDone } from "src/modules/warehouse/components/export-warehouse/create-items/export-options/items/item-for-packing/item-ref-by-request-packing-done";
import { ItemProductViewModeStep1 } from "src/modules/warehouse/components/export-warehouse/create-items/export-options/items/item-for-product-view-mode/item-product-view-mode-step1";
import { ItemProductViewModeStep2 } from "src/modules/warehouse/components/export-warehouse/create-items/export-options/items/item-for-product-view-mode/item-product-view-mode-step2.";
import { UploadFilePacking } from "src/modules/warehouse/components/export-warehouse/create-items/upload-file-packing";
import { AddPackingContainer } from "./add-packing-container ";
import { ToolbarRequestPackingCheck } from "./toolbar/toolbar-request-packing-check";

interface Iprops {
    checkValidateCallBack?: (calback: () => Promise<boolean>) => void;
}

export const ListExportPackingRefByRequestPackingBill = observer(({ checkValidateCallBack }: Iprops) => {
    const { data } = useCreateExportWarehousesContext();
    const [t, i18n, ready] = useTranslation('warehouse', { keyPrefix: 'create_warehouse' });

    let dataView
    if (data.isShowOrder) {
        dataView = data.data_request_packing
    } else {
        dataView = data.dataProductRefByRequesPacking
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
            return <ItemRefByRequestPacking item={item} index={index} key={index} />
        }
        if (step == INVENTORY_EXPORT_STATUS.STATUS_IN_PROGRESS) {
            return <ItemRefByRequestPackingCheck item={item} index={index} key={index} type={"request_packing"}/>
        }
        if (step == INVENTORY_EXPORT_STATUS.STATUS_FINISHED) {
            return <ItemRefByRequestPackingDone item={item} index={index} key={index} />
        }
        return null
    }

    const renderProductView = (step, item, index) => {
        if (step == INVENTORY_EXPORT_STATUS.STATUS_NEW) {
            return <ItemProductViewModeStep1 item={item} index={index} key={index} />
        }
        if (step == INVENTORY_EXPORT_STATUS.STATUS_IN_PROGRESS) {
            return <ItemProductViewModeStep2 item={item} index={index} key={index} />
        }
        if (step == INVENTORY_EXPORT_STATUS.STATUS_FINISHED) {
            return <ItemProductViewModeStep2 item={item} index={index} key={index} />
        }
        return null
    }

    const checkMatchQuantity = (item: ProductExportExtends) => {
        let check = false
        if (item.real_qty_export && item.qty_export) {
            check = item.real_qty_export?.every((real, index) => real.quantity == item.qty_export![index].quantity)
        }
        return check
    }

    const checkStep1 = async () => {
        let isCheck = true
        if (data.data_request_packing.length == 0) {
            isCheck = false
        }
        data.data_request_packing.forEach(bill => {
            bill.products?.forEach(item => {
                item.errorMinLength = undefined
                if (item.qty_export?.length == 0) {
                    isCheck = false
                    item.errorMinLength = "error_unit_compound"
                }
            })
        })
        return isCheck
    }

    const checkStep2 = async () => {
        let isCheck = true
        data.data_request_packing.forEach(bill => {
            bill.products?.forEach(item => {
                item.errorNotMatchQuantity = undefined
                item.erorrQuality = undefined
                if (!checkMatchQuantity(item)) {
                    isCheck = false
                    item.errorNotMatchQuantity = "error_not_match_quantity"
                }
                if (item.quality_export == "" || item.quality_export == null || item.quality_export == undefined) {
                    isCheck = false
                    item.erorrQuality = "eror_quality_enter"
                }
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
        <WarehouseExportProductsProvider data={dataView}>
            <BaseListLocal
                header={renderHeader(data?.step)}
                headerTable={data.step === INVENTORY_EXPORT_STATUS.STATUS_IN_PROGRESS && data.isShowOrder && <ToolbarRequestPackingCheck />}
                createItem={<AddPackingContainer context={WarehouseExportProductsContext} />}
                renderItem={(item, index) => {
                    if (data.isShowOrder) {
                        return renderItem(data.step, item, index)
                    } else {
                        return renderProductView(data.step, item, index)
                    }
                }}

                context={WarehouseExportProductsContext}
                label={t('product') || ''}
            />
        </WarehouseExportProductsProvider>
    )
})