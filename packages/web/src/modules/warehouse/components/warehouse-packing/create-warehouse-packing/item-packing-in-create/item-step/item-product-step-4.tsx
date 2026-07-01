import { SaleOrderItemExtend } from "core-server";
import { observer } from "mobx-react";
import { ImageView } from "web-components";

interface IItemProduct {
    obj: SaleOrderItemExtend;
}
export const ItemProductStep4 = observer(({ obj }: IItemProduct) => {
    return <div className="flex flex-row border-b px-3">
        <div className="flex flex-row space-x-2 w-5/12 items-center py-2 flex-none" >
            {obj.image_ids && obj.image_ids?.length > 0 ?
                <ImageView id={obj.image_ids[0]} className="w-16 h-9" />
                :
                <div className="w-16 h-9 flex justify-center items-center">
                    <img src={"/images/logo.png"} />
                </div>
            }
            <div className="flex flex-col">
                <span className="font-medium line-clamp-1">{obj.name}</span>
                <span className="text-xs text-gray-700">SKU: {obj.sku}</span>
            </div>
        </div>
        <div className="px-3 py-2 w-3/12 flex items-center flex-none space-x-2">
            {obj.real_qty!.map(temp => {
                if (temp.qty! > 0) {
                    return <div className="">
                        <span> {temp.qty}</span>
                        <span> {temp.counting_unit_name} </span>
                    </div>

                }
                return null
            }
            )}
        </div>
        <div className="px-3 py-2 flex items-center flex-none">
            <span>{obj.quality}</span>
        </div>

    </div>
})