import { isNullOrEmpty } from "core-common";
import { InventoryProductPovider, InventoryProductsContext, useCreateInventorysContext } from "core-modules";
import { INVENTORY_STATUS } from "core-server";
import { observer } from "mobx-react";
import { useEffect } from "react";
import { useTranslation } from "react-i18next";
import { BaseListLocal } from "src/based/containers/base-list-local";
import { ProductItemStep1 } from "src/modules/warehouse/components/inventory/create-items/check-product-items/product-item-step1";
import { ProductItemStep2 } from "src/modules/warehouse/components/inventory/create-items/check-product-items/product-item-step2";
import { ProductItemStep3 } from "src/modules/warehouse/components/inventory/create-items/check-product-items/product-item-step3";
import { ToolbarListProductCheck } from "../tab-container/toolbar-product-check";
import { AddProductContainer } from "./add-product-container";
import { ToolbarProduct } from "./toolbar-product";

interface IProps {
    onCheckProuductCallBack?: (calback: () => Promise<boolean>) => void;
}

export const ListingInventoryByProduct = observer((props: IProps) => {
    const [t, i18n, ready] = useTranslation('inventory', { keyPrefix: 'create_inventory' });
    const { data } = useCreateInventorysContext()

    const renderItem = (step, item, index) => {
        if (step == INVENTORY_STATUS.STATUS_NEW) {
            return <ProductItemStep1 item={item} index={index} key={index} />
        }
        if (step == INVENTORY_STATUS.STATUS_IN_PROGRESS) {
            return <ProductItemStep2 item={item} index={index} key={index} />
        }
        if (step == INVENTORY_STATUS.STATUS_FINISHED) {
            return <ProductItemStep3 item={item} index={index} key={index} />
        }
        return null
    }

    const checkStep1 = async () => {
        return data.products.length > 0
    }

    const checkStep2 = async () => {
        let pass = true
        data.products.forEach(item => {
            item.error_check_position = undefined
            item.error_check_result = undefined
            item.error_check_quality = undefined

            if (isNullOrEmpty(item.quality)) {
                item.error_check_quality = "error_check_quality"
                pass = false
            }
            if (Boolean(item.isChosePosition)) {

                if (item.positions.length == 0) {
                    item.error_check_position = "error_check_position1"
                    pass = false
                }
                item.positions.forEach(position => {
                    position.errorrChekingPosition = undefined
                    position.errorrChekingPosition = undefined
                    if (isNullOrEmpty(position.name)) {
                        position.errorrChekingPosition = "error_check_position2"
                        pass = false
                    }
                    if (position.quantitiesCombo && position.quantitiesCombo?.length == 0) {
                        position.errorCheckQuantity = "error_check_position3"
                        pass = false
                    }
                })

                item.real_qty_checking.forEach(qty => {
                    if (qty.quantity == 0) {
                        item.error_check_result = "error_check_result"
                        pass = false
                    }
                })
            }
        })

        return pass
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
        props.onCheckProuductCallBack && props.onCheckProuductCallBack(onCheck)
    }, [data.step])

    return (
        <InventoryProductPovider data={data.products}>
            <BaseListLocal
                context={InventoryProductsContext}
                renderToolbar={data.step == 1 && <ToolbarProduct
                    warehouseId={data.warehouse.id}
                    context={InventoryProductsContext}
                />}
                headerTable={data.step == 2 && <ToolbarListProductCheck />}
                renderItem={(item, index) =>
                    renderItem(data.step, item, index)
                }
                label={t('product') || ''}
                createItem={
                    data?.step === 1 && (
                        <AddProductContainer context={InventoryProductsContext} />
                    )
                }
            />
        </InventoryProductPovider>
    );
})