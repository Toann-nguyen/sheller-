import { INVENTORY_EXPORT_STATUS, REFERENCE_SUBTAB } from "core-model";
import { WarehouseExportProductsContext, WarehouseExportProductsProvider, useCreateExportWarehousesContext } from "core-modules";
import { ProductExportExtends } from "core-server";
import { observer } from "mobx-react";
import { useEffect } from "react";
import { useTranslation } from "react-i18next";
import { BaseListLocal } from "src/based/containers/base-list-local";
import { ItemRefByPackingCheck } from "src/modules/warehouse/components/export-warehouse/create-items/export-options/items/item-for-packing/item-ref-by-packing-check";
import { ItemRefByRequestPacking } from "src/modules/warehouse/components/export-warehouse/create-items/export-options/items/item-for-packing/item-ref-by-request-packing";
import { ItemRefByRequestPackingDone } from "src/modules/warehouse/components/export-warehouse/create-items/export-options/items/item-for-packing/item-ref-by-request-packing-done";
import { ItemProductViewModeRefByPackingStep2 } from "src/modules/warehouse/components/export-warehouse/create-items/export-options/items/item-for-product-view-mode/item-product-view-mode-ref-by-packing-step2";
import { ItemProductViewModeStep1 } from "src/modules/warehouse/components/export-warehouse/create-items/export-options/items/item-for-product-view-mode/item-product-view-mode-step1";
import { ItemProductViewModeStep2 } from "src/modules/warehouse/components/export-warehouse/create-items/export-options/items/item-for-product-view-mode/item-product-view-mode-step2.";
import { UploadFilePacking } from "src/modules/warehouse/components/export-warehouse/create-items/upload-file-packing";
import { AddPackingContainer } from "./add-packing-container ";
import { ToolbarListPackingBillCheck } from "./toolbar/toolbar-packing-bill-check";

interface Iprops {
    checkValidateCallBack?: (calback: () => Promise<boolean>) => void;
}

export const ListExportPackingRefByPackingBill = observer(({ checkValidateCallBack }: Iprops) => {
    const { data } = useCreateExportWarehousesContext();
    const [t, i18n, ready] = useTranslation('warehouse', { keyPrefix: 'create_warehouse' });

    let dataView
    if (data.isShowOrder) {
        dataView = data.data_packing_bill
    } else {
        dataView = data.dataProductRefByPackingBill
    }

    let actionExclude: number[] = []
    if(data.reference_subtab == REFERENCE_SUBTAB.PACKING_REASON_TYPE_COMBO ){
        actionExclude = [4]
    }
    if(data.reference_subtab == REFERENCE_SUBTAB.PACKING_REASON_TYPE_NEW_PRODUCT){
        actionExclude = [4]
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
            return <ItemRefByPackingCheck item={item} index={index} key={Math.random()}
                type={"packing"}
            />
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
            return <ItemProductViewModeRefByPackingStep2 item={item} index={index} key={index} />
        }
        if (step == INVENTORY_EXPORT_STATUS.STATUS_FINISHED) {
            return <ItemProductViewModeStep2 item={item} index={index} key={index} />
        }
        return null
    }

    const checkStep1 = async () => {
        let isCheck = true
        if (data.data_packing_bill.length == 0) {
            isCheck = false
        }
        data.data_packing_bill.forEach(bill => {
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

    const checkMatchQuantity = (item: ProductExportExtends) => {
        let check = false
        if (item.real_qty_export && item.qty_export) {
            check = item.real_qty_export?.every((real, index) => real.quantity == item.qty_export![index].quantity)
        }
        return check
    }

    const checkStep2 = async () => {
        let isCheck = true
        data.data_packing_bill.forEach(bill => {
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
                headerTable={data.step === INVENTORY_EXPORT_STATUS.STATUS_IN_PROGRESS && data.isShowOrder && <ToolbarListPackingBillCheck actionExclude={actionExclude} />}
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