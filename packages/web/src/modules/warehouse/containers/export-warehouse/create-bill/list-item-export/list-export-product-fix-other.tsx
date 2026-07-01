import { INVENTORY_EXPORT_STATUS } from "core-model";
import { WarehouseExportProductsContext, WarehouseExportProductsProvider, useCreateExportWarehousesContext } from "core-modules";
import { ProductExportExtends } from "core-server";
import { observer } from "mobx-react";
import { useEffect } from "react";
import { useTranslation } from "react-i18next";
import { BaseListLocal } from "src/based/containers/base-list-local";
import { ItemProductFixOtherExport } from "src/modules/warehouse/components/export-warehouse/create-items/export-options/items/item -for-fix-other/item-product-fix-other";
import { ItemProductFixOtherExportChecking } from "src/modules/warehouse/components/export-warehouse/create-items/export-options/items/item -for-fix-other/item-product-fix-other-checking";
import { ItemProductFixOtherExportDone } from "src/modules/warehouse/components/export-warehouse/create-items/export-options/items/item -for-fix-other/item-product-fix-other-done";
import { AddProductContainer } from "./add-product-container";
import { ToolbarProduct } from "./toolbar/toolbar-product";
import { ToolbarListProductCheck } from "./toolbar/toolbar-product-check";

interface Iprops {
    checkValidateCallBack?: (calback: () => Promise<boolean>) => void;
}

export const ListExportProductFixOther = observer(({ checkValidateCallBack }: Iprops) => {
    const { data, } = useCreateExportWarehousesContext();
    const [t, i18n, ready] = useTranslation('warehouse', { keyPrefix: 'create_warehouse' });

    const renderItem = (step, item, index) => {
        if (step == INVENTORY_EXPORT_STATUS.STATUS_NEW) {
            return <ItemProductFixOtherExport key={index} item={item} index={index} />
        }
        if (step == INVENTORY_EXPORT_STATUS.STATUS_IN_PROGRESS) {
            return <ItemProductFixOtherExportChecking key={Math.random()} item={item} index={index} />
        }
        if (step == INVENTORY_EXPORT_STATUS.STATUS_FINISHED) {
            return <ItemProductFixOtherExportDone key={index} item={item} index={index} />
        }
        return null
    }

    const checkStep1 = async () => {
        let isCheck = true
        if (data.products.length == 0) {
            isCheck = false
        }
        data.products.forEach(item => {
            item.errorMinLength = undefined
            if (item.qty_export?.length == 0) {
                isCheck = false
                item.errorMinLength = "error_unit_compound"
            }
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
        data.products.forEach(item => {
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
        data.productsWithQuantity.forEach((item) => {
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

    return <WarehouseExportProductsProvider data={data.products}>
        <BaseListLocal
            context={WarehouseExportProductsContext}
            renderToolbar={data.step === 1 && <ToolbarProduct context={WarehouseExportProductsContext} warehouseId={data.warehouse.id} />}
            headerTable={data.step === 2 && <ToolbarListProductCheck />}
            renderItem={(item, index) => renderItem(data.step, item, index)}
            label={t('product') || ''}
            createItem={
                data?.step === 1 && (
                    <AddProductContainer context={WarehouseExportProductsContext} />
                )
            }
        />
    </WarehouseExportProductsProvider>
})