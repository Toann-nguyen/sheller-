import { WAREHOUSE_PACKING_TYPE } from "core-model";
import { useDetailPackingWarehousesContext } from "core-modules";
import { observer } from "mobx-react";
import { ListCombo } from "./list-type/list-combo";
import { ListNewProduct } from "./list-type/list-new-product";
import { ListOrder } from "./list-type/list-order";
interface IProps {

}
export const DetailListWithType = observer(({  }: IProps) => {
    const { detail } = useDetailPackingWarehousesContext();
    return <div>
        {detail.type === WAREHOUSE_PACKING_TYPE.ORDER &&
            <ListOrder/>
        }
        {detail.type === WAREHOUSE_PACKING_TYPE.COMBO &&
            <ListCombo />
        }
        {detail.type === WAREHOUSE_PACKING_TYPE.NEW_PRODUCT &&
            <ListNewProduct />
        }
    </div>
})