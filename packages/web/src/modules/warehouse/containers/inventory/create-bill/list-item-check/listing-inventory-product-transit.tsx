import { isNullOrEmpty } from "core-common";
import { InventoryProductPovider, InventoryProductsContext, useCreateInventorysContext } from "core-modules";
import { INVENTORY_STATUS } from "core-server";
import { observer } from "mobx-react";
import { useEffect } from "react";
import { useTranslation } from "react-i18next";
import { BaseListLocal } from "src/based/containers/base-list-local";
import { ProductOfOrderStep1 } from "src/modules/warehouse/components/inventory/create-items/check-order-items/product-of-order-step1";
import { TransitionItemStep1 } from "src/modules/warehouse/components/inventory/create-items/check-transit-items/transition-item-step1";
import { TransitionItemStep2 } from "src/modules/warehouse/components/inventory/create-items/check-transit-items/transition-item-step2";
import { TransitionItemStep3 } from "src/modules/warehouse/components/inventory/create-items/check-transit-items/transition-item-step3";
import { ToolbarListTransitionCheck } from "../tab-container/toolbar-transition-check";
import { AddRequestTranferBillContainer } from "./add-request-transfer-bill-container";
import { ToolbaRequestPackingSelect } from "./toolbar-request-packing-select";

interface IProps {
    onCheckProuductCallBack?: (calback: () => Promise<boolean>) => void
}

export const ListRequestTransitionByProduct = observer((props: IProps) => {
    const [t, i18n, ready] = useTranslation('inventory', { keyPrefix: 'create_inventory' });
    const { data } = useCreateInventorysContext()
    let dataView = data.transit_bill
    if (data.isShowProduct) {
        dataView = data.getProductForProductViewMmode;
    }

    const renderItem = (step, item, index) => {
        if (step == INVENTORY_STATUS.STATUS_NEW) {
            return <TransitionItemStep1 key={index} index={index} item={item} />
        }
        if (step == INVENTORY_STATUS.STATUS_IN_PROGRESS) {
            return <TransitionItemStep2 key={index} index={index} item={item} />
        }
        if (step == INVENTORY_STATUS.STATUS_FINISHED) {
            return <TransitionItemStep3 key={index} index={index} item={item} />
        }
        return null
    }


    const renderProductView = (step, item, index) => {
        if (step == INVENTORY_STATUS.STATUS_NEW) {
            return <ProductOfOrderStep1 item={item} index={index} key={index} />
        }
        if (step == INVENTORY_STATUS.STATUS_IN_PROGRESS) {
            return <ProductOfOrderStep1 item={item} index={index} key={index} />
        }
        if (step == INVENTORY_STATUS.STATUS_FINISHED) {
            return <ProductOfOrderStep1 item={item} index={index} key={index} />
        }
        return null
    }

    const checkStep1 = async () => {
        return data.transit_bill.length > 0
    }
    const checkStep2 = async () => {
        let pass = true
        data.transit_bill.forEach(bill => {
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
                context={InventoryProductsContext}
                headerTable={
                    data.step == INVENTORY_STATUS.STATUS_IN_PROGRESS && (
                        <ToolbarListTransitionCheck />
                    )
                }
                renderToolbar={data.step == 1 && !data.isShowProduct && <ToolbaRequestPackingSelect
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
                label={t('bill') || ''}
                createItem={<AddRequestTranferBillContainer />}
            />
        </InventoryProductPovider>
    );
})




