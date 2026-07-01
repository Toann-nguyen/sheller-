import { isNullOrEmpty } from "core-common";
import { InventoryProductPovider, InventoryProductsContext, useCreateInventorysContext } from "core-modules";
import { INVENTORY_STATUS } from "core-server";
import { observer } from "mobx-react";
import { useEffect } from "react";
import { useTranslation } from "react-i18next";
import { BaseListLocal } from "src/based/containers/base-list-local";
import { OrderItemCheckStep1 } from "src/modules/warehouse/components/inventory/create-items/check-order-items/order-item-step1";
import { OrderItemCheckStep2 } from "src/modules/warehouse/components/inventory/create-items/check-order-items/order-item-step2";
import { OrderItemCheckStep3 } from "src/modules/warehouse/components/inventory/create-items/check-order-items/order-item-step3";
import { ProductOfOrderStep1 } from "src/modules/warehouse/components/inventory/create-items/check-order-items/product-of-order-step1";
import { ProductItemAtProductViewModeStep2 } from "src/modules/warehouse/components/inventory/create-items/item-switch-view-mode/order-at-product-view-mode-step2";
import { ToolbarOrderModeCheck } from "../tab-container/toolbar-order-check";
import { AddOrderContainer } from "./add-order-container";
import { ToobarOrderSelect } from "./toolbar-order-select";

interface IProps {
    onCheckProuductCallBack?: (calback: () => Promise<boolean>) => void
}

export const ListingInventoryByOrder = observer((props: IProps) => {
    const [t, i18n, ready] = useTranslation('inventory', { keyPrefix: 'create_inventory' });
    const { data } = useCreateInventorysContext()
    let dataView = data.orders
    if (data.isShowProduct) {
        dataView = data.getProductForProductViewMmode;
    }

    const renderItem = (step, item, index) => {
        if (step == INVENTORY_STATUS.STATUS_NEW) {
            return <OrderItemCheckStep1 item={item} index={index} key={index} />
        }
        if (step == INVENTORY_STATUS.STATUS_IN_PROGRESS) {
            return <OrderItemCheckStep2 item={item} index={index} key={index} />
        }
        if (step == INVENTORY_STATUS.STATUS_FINISHED) {
            return <OrderItemCheckStep3 item={item} index={index} key={index} />
        }
        return null
    }

    const renderProductView = (step, item, index) => {
        if (step == INVENTORY_STATUS.STATUS_NEW) {
            return <ProductOfOrderStep1 item={item} index={index} key={index} />
        }
        if (step == INVENTORY_STATUS.STATUS_IN_PROGRESS) {
            return <ProductItemAtProductViewModeStep2 item={item} index={index} key={index} />
        }
        if (step == INVENTORY_STATUS.STATUS_FINISHED) {
            return <ProductItemAtProductViewModeStep2 item={item} index={index} key={index} />
        }
        return null
    }

    const checkStep1 = async () => {
        return data.orders.length > 0
    }

    const checkStep2 = async () => {
        let pass = true
        data.orders.forEach(bill => {
            bill.products?.forEach(item => {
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
        <InventoryProductPovider data={dataView}>
            <BaseListLocal
                headerTable={data.step == INVENTORY_STATUS.STATUS_IN_PROGRESS && !data.isShowProduct && <ToolbarOrderModeCheck />}
                context={InventoryProductsContext}
                renderToolbar={data.step == 1 && <ToobarOrderSelect
                    context={InventoryProductsContext}
                />}
                renderItem={(item, index) => {
                    if (!data.isShowProduct) {
                        return renderItem(data.step, item, index)
                    }
                    if (data.isShowProduct) {
                        return renderProductView(data.step, item, index)
                    }
                    return null;
                }
                }
                label={t('order') || ''}
                createItem={<AddOrderContainer />}
            />
        </InventoryProductPovider>
    );
})




