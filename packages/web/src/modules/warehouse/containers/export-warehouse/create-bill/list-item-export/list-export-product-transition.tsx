import { INVENTORY_EXPORT_STATUS } from "core-model";
import { WarehouseExportProductsContext, WarehouseExportProductsProvider, useCreateExportWarehousesContext } from "core-modules";
import { ProductExportExtends } from "core-server";
import { observer } from "mobx-react";
import { useEffect } from "react";
import { useTranslation } from "react-i18next";
import { BaseListLocal } from "src/based/containers/base-list-local";
import { ItemProductViewModeStep1 } from "src/modules/warehouse/components/export-warehouse/create-items/export-options/items/item-for-product-view-mode/item-product-view-mode-step1";
import { ItemProductViewModeStep2 } from "src/modules/warehouse/components/export-warehouse/create-items/export-options/items/item-for-product-view-mode/item-product-view-mode-step2.";
import { ItemProductTransitionExport } from "src/modules/warehouse/components/export-warehouse/create-items/export-options/items/item-for-transition/item-product-transition";
import { ItemProductTransitionChecking } from "src/modules/warehouse/components/export-warehouse/create-items/export-options/items/item-for-transition/item-product-transition-checking";
import { ItemProductTransitionDoneExport } from "src/modules/warehouse/components/export-warehouse/create-items/export-options/items/item-for-transition/item-product-transition-done";
import { ItemProductTransitionOtherExport } from "src/modules/warehouse/components/export-warehouse/create-items/export-options/items/item-for-transition/item-product-transition-other";
import { AddProductTransitionContainer } from "./add-product-transition-container";
import { ToolbarSelectByTab } from "./toolbar/toolbar-compound";
import { ToolbarListTransitionProductCheck } from "./toolbar/toolbar-transition-product-check";

interface Iprops {
    checkValidateCallBack?: (calback: () => Promise<boolean>) => void;
}

export const ListExportProductTransition = observer(({ checkValidateCallBack }: Iprops) => {
    const { data, } = useCreateExportWarehousesContext();
    const [t, i18n, ready] = useTranslation('warehouse', { keyPrefix: 'create_warehouse' });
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
        if (data.data_transfer.length == 0) {
            isCheck = false
        }
        data.data_transfer.forEach(bill => {
            bill.items?.forEach(item => {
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
        data.data_transfer.forEach(bill => {
            bill.items?.forEach(item => {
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

        data.dataProductsFromTransition.forEach((item) => {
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

    return <WarehouseExportProductsProvider data={data.isShowOrder ? data.data_transfer : data.dataProductsFromTransition}>
        <BaseListLocal
            // header={renderHeader(data?.step)}
            context={WarehouseExportProductsContext}
            renderToolbar={!data.onlyWithTransfer && data.step == 1 && <ToolbarSelectByTab
                context={WarehouseExportProductsContext}
            />}
            headerTable={data.step == 2 && data.isShowOrder && <ToolbarListTransitionProductCheck />}
            renderItem={(item, index) => {
                if (data.isShowOrder) {
                    if (data.step === 1) {
                        if (item.type_temp === 'other')
                            return <ItemProductTransitionOtherExport key={index} products={item.products} item={item} index={index} />
                        else
                            return <ItemProductTransitionExport key={index} item={item} index={index} />
                    }

                    if (data.step == 2) {
                        return <ItemProductTransitionChecking key={index} item={item} index={index} />
                    }
                    if (data.step == 3) {
                        return <ItemProductTransitionDoneExport key={index} item={item} index={index} />
                    }
                    return null;
                }
                else
                    return renderProductView(data.step, item, index)
            }
            }
            label={t('product') || ''}
            createItem={
                data?.step === 1 && (
                    <AddProductTransitionContainer context={WarehouseExportProductsContext} />
                )
            }
        />
    </WarehouseExportProductsProvider>
})