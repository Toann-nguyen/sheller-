import { WAREHOUSE_PACKING_TYPE } from "core-model";
import { useCreatePackingWarehousesContext } from "core-modules";
import { observer } from "mobx-react";
import { ListComboInPacking } from "./list-combo-in-packing";
import { ListNewProductInPacking } from "./list-new-product-in-packing";
import { ListOrderInPacking } from "./list-order-in-packing";
interface IProps {
    checkValidateCallBack: (calback: () => Promise<boolean>) => void;
}
export const ListPackingWithType = observer(({ checkValidateCallBack }: IProps) => {
    const { data } = useCreatePackingWarehousesContext();
    return <div>
        {data.type === WAREHOUSE_PACKING_TYPE.ORDER &&
            <ListOrderInPacking checkValidateCallBack={checkValidateCallBack} />
        }
        {data.type === WAREHOUSE_PACKING_TYPE.COMBO &&
            <ListComboInPacking checkValidateCallBack={checkValidateCallBack} />
        }
        {data.type === WAREHOUSE_PACKING_TYPE.NEW_PRODUCT &&
            <ListNewProductInPacking checkValidateCallBack={checkValidateCallBack} />
        }
    </div>
})