import { observer } from "mobx-react";
import { SelectProductsQtyContainer } from "src/modules/warehouse/containers/warehouse-order/create-order/select-products/select-products-qty";

export const TabProductRequest = observer(() => {
    return (
        <div className="w-full">
            <SelectProductsQtyContainer />
        </div>
    );
})