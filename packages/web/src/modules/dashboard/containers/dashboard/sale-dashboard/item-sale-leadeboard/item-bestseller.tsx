import { priceFormatter } from "core-common"
import { DataBestSealeProduct } from "core-modules"
import { ImageView } from "web-components"

interface IProps {
    item: DataBestSealeProduct
}

export const ItemBestsellerLeadboard = ({ item }: IProps) => {
    return <div className="px-3 w-full flex justify-between p-3 items-center">
        <div className="flex w-full items-center  space-x-3" >
            {item?.image_ids && item?.image_ids.length > 0 ?
                <ImageView id={item.image_ids[0]} className="flex-none w-[64px] h-9 object-cover " />
                :
                <img className="flex-none w-[64px] h-9 object-cover "
                    src="/images/logo.png"
                />
            }
            <div className="flex flex-col">
                <span className="font-medium">{item.name}</span>
                <span className="text-lxs">SKU : {item.sku}</span>
            </div>
        </div>
        <span className="font-medium text-llg">{priceFormatter(Number(item.total_revenue))}</span>
    </div>
}