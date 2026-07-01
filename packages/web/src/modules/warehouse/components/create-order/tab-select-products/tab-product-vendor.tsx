import { observer } from "mobx-react";
import { SelectProductsVendorContainer } from "src/modules/warehouse/containers/warehouse-order/create-order/select-products/select-products-vendor";

export const TabProductVendor = observer(() => {
    return (
        <div className="w-full">
            <SelectProductsVendorContainer/>
        </div>
    );
})