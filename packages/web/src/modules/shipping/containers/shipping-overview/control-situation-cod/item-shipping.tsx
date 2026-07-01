
import { TransportQuantityItem } from "core-server";
import { observer } from "mobx-react";
import { ImageView } from "web-components";
interface IProps {
    item: TransportQuantityItem
}

export const ItemShipping = observer(({ item }: IProps) => {
    return (
        <div className="flex-1 flex flex-col">
            <div className="min-w-[84px] text-gray-700 flex flex-col justify-center items-center space-y-2 hover:bg-gray-50">
                {
                    item.image_ids && item.image_ids.length > 0 ? <ImageView
                        id={item.image_ids[0]}
                        className="w-[72px] h-[24px]" />
                        :
                        <img className="border w-[72px] h-[24px] aspect-[3/1] object-cover" src="/images/logo.png" />
                }
                {item.data?.map((el, index) => (
                    <span key={index} className="">{el.number_transport}</span>
                ))}

            </div>
        </div>
    )
})