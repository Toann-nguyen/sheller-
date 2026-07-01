import classNames from "classnames";
import { PackingPackageModel, SaleOrderItemExtend } from "core-server";
import { observer } from "mobx-react";
import { useReducer } from "react";
import Barcode from "react-barcode";
import { ButtonIcon, ImageView } from "web-components";

interface IProps {
    product: SaleOrderItemExtend;
    i: any;
    itemProductInOrder: SaleOrderItemExtend;
    pack: PackingPackageModel;
    onDeleteItemInPack: (itemProductInOrder: SaleOrderItemExtend, pack: PackingPackageModel) => void
}
export const ItemProductOther = observer(({ product, i, itemProductInOrder, pack, onDeleteItemInPack }: IProps) => {
    const [, forceUpdate] = useReducer(x => x + 1, 0);
    const qtyPack = (id) => {
        let temp = product.qty_packing.find(x => x.counting_unit_id === id)
        if (temp) return temp.qty
        return 0
    }
    const onChangeInput = (e, temp) => {
        const newValue = Number(e.target.value);
        if (newValue > qtyPack(temp.counting_unit_id)!) {
            temp.qty = qtyPack(temp.counting_unit_id);
        } else {
            temp.qty = newValue;
        }
        forceUpdate();
    }
    const onKeyPress = (e) => {
        if (isNaN(Number(e.key))) {
            e.preventDefault();
        }
    }
    return <div key={i} className="py-2 px-3 space-x-2  border-b flex flex-row">
        <div className="flex flex-row items-center space-x-2 w-1/2">
            {product.image_ids && product.image_ids?.length > 0 ?
                <ImageView id={product.image_ids[0]} className="w-[72px h-10" />
                :
                <div className="w-16 h-9 flex justify-center items-center">
                    <img src={"/images/logo.png"} />
                </div>
            }
            <div className="flex flex-col items-start">
                <span className="font-medium line-clamp-1">{product.name}</span>
                <span className="text-xs text-gray-700">SKU: {product.sku}</span>
            </div>
        </div>
        <div className="w-1/2 justify-between flex flex-row items-center">
            <Barcode value={product.barcode || product.sku!} width={0.5}
                height={28}
                fontSize={10}
            />
            <div className="flex flex-row items-center">
                <span className="text-center">
                    {product.qty_in_pack.map(temp => {
                        return <div className="space-x-1">
                            <input
                                // disabled={qtyPack(temp.counting_unit_id) == 0}
                                value={temp.qty}
                                onKeyPress={(e) => {
                                    onKeyPress(e)
                                }}
                                onChange={(e) => {
                                    //temp.qty = e.target.value
                                    onChangeInput(e, temp)
                                }}
                                className={classNames(`focus:outline-none bg-transparent focus:ring-2 focus:ring-transparent w-10 hover:none border-b text-center`,
                                )} />
                            <span > {temp.counting_unit_name}  </span>
                        </div>
                    })}
                </span>
            </div>
            <ButtonIcon icon="delete-outline" size="xs"
                onClick={() => onDeleteItemInPack(itemProductInOrder!, pack)}
            />
        </div>
    </div>

})