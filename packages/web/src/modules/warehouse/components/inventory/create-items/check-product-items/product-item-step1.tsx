import { useInventoryContext } from "core-modules";
import { InventoryProductModel } from "core-server";
import Barcode from "react-barcode";
import { useTranslation } from "react-i18next";
import { Colors } from "web-assets";
import { IconBase, ImageView } from "web-components";

interface IProps {
    item?: InventoryProductModel,
    index: number
}

export const ProductItemStep1 = ({ item, index }: IProps) => {
    const { removeItem } = useInventoryContext()
    const [t, i18n, ready] = useTranslation('inventory', { keyPrefix: 'create_inventory' });
    return (
        <div className="w-full px-3 py-2 flex flex-row items-start justify-between border-b-[1px]">
            <div className="flex-[4] flex flex-row space-x-2">
                <span className="w-[50px]">{index + 1}</span>
                {item?.image_ids && item.image_ids.length > 0 ?
                    <ImageView id={item.image_ids[0]} className='object-cover w-[72px] h-[40px]' />
                    :
                    <img src={'/images/logo.png'} className='w-[72px] h-[40px] object-cover' />
                }
                <div className="flex flex-col space-y-1 flex-none">
                    <span className="text-lmd font-medium text-black line-clamp-1">{item?.name}</span>
                    <span className="text-lxs">SKU: {item?.sku}</span>
                </div>
            </div>
            <div className="flex-1 flex flex-row justify-between">
                <div className="min-w-[165px] h-full flex flex-col items-center">
                    <Barcode value={item?.barcode || ""} width={0.8} height={32} displayValue={false} margin={0} marginLeft={undefined} marginRight={undefined} />
                    <span className="text-lsm font-normal">{item?.barcode}</span>
                </div>
                <button onClick={() => removeItem && removeItem(item?.id)}><IconBase icon={"delete-outline"} size={"14px"} color={Colors.gray[400]} /></button>
            </div>
        </div>
    )
}