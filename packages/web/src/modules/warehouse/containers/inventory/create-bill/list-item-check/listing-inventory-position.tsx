import { InventoryProductPovider, InventoryProductsContext, useCreateInventorysContext } from "core-modules";
import { INVENTORY_STATUS } from "core-server";
import { observer } from "mobx-react";
import { useTranslation } from "react-i18next";
import { BaseListLocal } from "src/based/containers/base-list-local";
import { PositionItemStep1 } from "src/modules/warehouse/components/inventory/create-items/check-position-items/position-item-step1";
import { PositionItemStep2 } from "src/modules/warehouse/components/inventory/create-items/check-position-items/position-item-step2";
import { ProductOfPositionStep1 } from "src/modules/warehouse/components/inventory/create-items/check-position-items/product-of-position-step1";
import { ToolbarPositionCheck } from "../tab-container/toolbar-position-check";
import { PositionContainer } from "./position-container";
import { ToobarPositionSelect } from "./toolbar-position-select";

interface IProps {
    onCheckProuductCallBack?: (calback: () => Promise<boolean>) => void
}

export const ListingIventoryByPosition = observer((props: IProps) => {
    const [t, i18n, ready] = useTranslation('inventory', { keyPrefix: 'create_inventory' });
    const { data } = useCreateInventorysContext()
    let dataView: any = data.positions
    if (data.isShowProduct) {
        dataView = [1, 2, 3, 4, 5]
    }
    const renderLable = () => {
        if (!data.isShowProduct) {
            return t("position")
        } else {
            return t("product")
        }
    }

    const renderItem = (step, item, index) => {
        if (step == INVENTORY_STATUS.STATUS_NEW) {
            return <PositionItemStep1 key={index} index={index} item={item} />
        }
        if (step == INVENTORY_STATUS.STATUS_IN_PROGRESS) {
            return <PositionItemStep2 key={index} index={index} item={item} />
        }
        if (step == INVENTORY_STATUS.STATUS_FINISHED) {
            return <PositionItemStep2 key={index} index={index} item={item} />
        }
        return null
    }

    const renderProductView = (step, item, index) => {
        if (step == INVENTORY_STATUS.STATUS_NEW) {
            return <ProductOfPositionStep1 item={item} index={index} key={index} />
        }
        if (step == INVENTORY_STATUS.STATUS_IN_PROGRESS) {
            return <ProductOfPositionStep1 item={item} index={index} key={index} />
        }
        if (step == INVENTORY_STATUS.STATUS_FINISHED) {
            return <ProductOfPositionStep1 item={item} index={index} key={index} />
        }
        return null
    }

    return (
        <InventoryProductPovider data={dataView}>
            <BaseListLocal
                context={InventoryProductsContext}
                headerTable={
                    data.step != INVENTORY_STATUS.STATUS_NEW && !data.isShowProduct && (
                        <ToolbarPositionCheck />
                    )
                }
                renderToolbar={data.step == INVENTORY_STATUS.STATUS_NEW && !data.isShowProduct && <ToobarPositionSelect
                    context={InventoryProductsContext}
                />}
                createItem={
                    data.positions.length == 0 && <PositionContainer />
                }
                renderItem={(item, index) => {
                    if (!data.isShowProduct) {
                        return renderItem(data.step, item, index)
                    }
                    if (data.isShowProduct) {
                        return renderProductView(data.step, item, index)
                    }
                    return null;
                }}
                label={renderLable() || ''}
            />
        </InventoryProductPovider>
    );
})