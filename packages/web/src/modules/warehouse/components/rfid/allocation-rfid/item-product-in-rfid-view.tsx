import { ProductRFIDExtent } from "core/src/based/servers/params/allocation-rfid.param"
import { observer } from "mobx-react"
import Barcode from "react-barcode"
import { ImageView } from "web-components"
interface IProps {
    product: ProductRFIDExtent
}
export const ItemProductInRFIDView = observer(({ product }: IProps) => {

    return <div className="flex flex-row items-center space-x-2 px-3 border-b py-2">
        <div className="flex flex-row w-[60%]">
            <div className="w-[72px] h-[40px]">
                {product?.image_ids && product?.image_ids?.length > 0 &&
                    <ImageView id={product?.image_ids[0]} className="w-[72px] h-[40px] object-cover" />
                }
            </div>
            <div className="flex flex-col">
                <span className="font-medium">{product?.name}</span>
                <span className="text-gray-700 text-lxs">SKU: {product?.sku}</span>
            </div>
        </div>
        <div className="flex flex-row w-[40%]">
            <div className="flex flex-col space-y-1 w-1/3">
                <Barcode
                    value={product.barcode || ""}
                    displayValue={false}
                    width={1}
                    height={30}
                    margin={0}
                />
                <span className="text-gray-700 text-lxs">{product.barcode}</span>
            </div>
            <div className="w-1/3">
                {product.quantity} {product.counting_unit_name}
            </div>
            <div className="w-1/3 flex justify-end">

            </div>
        </div>
    </div>
})