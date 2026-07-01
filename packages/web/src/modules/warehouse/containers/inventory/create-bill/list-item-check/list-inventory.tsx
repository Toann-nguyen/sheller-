import { TRANSFER_TYPE } from "core-model";
import { useCreateInventorysContext } from "core-modules";
import { INVENTORY_OPTION_TYPE, INVENTORY_TYPE } from "core-server";
import { observer } from "mobx-react";
import { ListingInventoryByOrder } from "./listing-inventory-orders";
import { ListRequestTransitionByPackage } from "./listing-inventory-package-transit";
import { ListingIventoryByPosition } from "./listing-inventory-position";
import { ListRequestTransitionByProduct } from "./listing-inventory-product-transit";
import { ListingInventoryByProduct } from "./listting-product";

interface Iprops {
    onCheckProuductCallBack?: (calback: () => Promise<boolean>) => void;
}

export const ListInventory = observer((props: Iprops) => {
    const { data } = useCreateInventorysContext();
    return (
        <div>
            {data.referece_type == INVENTORY_TYPE.CHECK_PRODUCT && data.option_type == INVENTORY_OPTION_TYPE.BY_PRODUCT &&
                <ListingInventoryByProduct onCheckProuductCallBack={props.onCheckProuductCallBack} />}
            {data.referece_type == INVENTORY_TYPE.CHECK_PRODUCT && data.option_type == INVENTORY_OPTION_TYPE.BY_POSITION &&
                <ListingIventoryByPosition onCheckProuductCallBack={props.onCheckProuductCallBack} />}
            {data.referece_type == INVENTORY_TYPE.CHECK_ORDER &&
                <ListingInventoryByOrder onCheckProuductCallBack={props.onCheckProuductCallBack} />}
            {data.referece_type == INVENTORY_TYPE.CHECK_TRANSITION && data.transfer_type == TRANSFER_TYPE.PACKAGE &&
                <ListRequestTransitionByPackage onCheckProuductCallBack={props.onCheckProuductCallBack} />}
            {data.referece_type == INVENTORY_TYPE.CHECK_TRANSITION && data.transfer_type == TRANSFER_TYPE.PRODUCT &&
                <ListRequestTransitionByProduct onCheckProuductCallBack={props.onCheckProuductCallBack} />}
        </div>
    )
})