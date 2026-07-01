import { ISaleOrderItem } from "core-server";
import { observer } from "mobx-react";
import { useTranslation } from "react-i18next";
import { ImageView } from "web-components";
interface IProps {
    product: ISaleOrderItem,
    i: number
}
export const ItemSaleOrder = observer(({ product, i }: IProps) => {
    const [t] = useTranslation("process_order", { keyPrefix: "modal_assign_order" });
    return <div key={i} className="flex flex-row py-2.5 px-3 h-20 border-b border-gray-100 justify-between text-gray-700">
        <div className="w-full flex items-start flex-row space-x-2">
            <ImageView id={product?.image_ids?.[0]} className="w-[72px] h-[40px] flex-none object-cover"/>
            <div className="flex flex-col gap-0.5">
                <span className="font-medium text-lmd text-gray-700 line-clamp-2">{product.name}</span>
                <span className="text-lxs">Barcode: {product.barcode}</span>
                <span className="text-lxs">SKU: {product.sku}</span>
            </div>
        </div>
        <div className="flex-none min-w-[60px] flex justify-center items-center">
            <span className="font-medium text-lxs text-gray-700">{product.quantity?.map((item, index) => <div key={index} className='space-x-1'>
                <span>{item.qty_ordered}</span>
                <span>{item.counting_unit_name}</span>
            </div>)} </span>
        </div>
    </div>

})