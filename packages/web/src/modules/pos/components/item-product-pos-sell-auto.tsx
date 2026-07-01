import classNames from "classnames";
import { currencyFormat } from "core-common";
import { POSProductExtend } from "core-model";
import { observer } from "mobx-react";
import { Colors } from "web-assets";
import { IconBase, ImageView } from "web-components";
interface IProps {
    item: POSProductExtend;
    index: number
}
export const ItemProductPosSellAuto = observer(({ item, index }: IProps) => {
    
    return <div className={classNames("flex w-full px-3 py-3  items-center space-x-2 border-b hover:bg-blue-50 group group2",

    )}>
        <span className="w-8 text-center flex-none">{index + 1}</span>
        <div className="w-full flex flex-row space-x-2">
            {item.image_ids && item.image_ids.length > 0 ?
                <ImageView id={item.image_ids[0]} className='object-contain aspect-[16/9] h-[60px] border' />
                :
                <img src={'/images/app/product-image-default.png'} className='aspect-[16/9] h-[60px] object-cover border' />
            }
            <div className=" flex flex-col space-y-1 ">
                <div className="space-x-1">
                    <span className="font-medium">{item.name}</span>
                    <IconBase icon="infor-outline" size={"14px"} color={Colors.blue[300]} />
                </div>
                <span className="text-xs">SKU: {item.sku}</span>
            </div>
        </div>
        <div className="flex-none flex flex-row">
            {item?.posQuantity?.map((unit, j) =>
                <div key={j} className="w-full flex flex-row space-x-4">
                    <div className="w-20 flex flex-row space-x-1 justify-center items-center">

                        <span>{unit.qty}</span>

                    </div>
                    <button className="w-32 flex items-center">
                        <span>{unit.counting_unit_name}</span>
                    </button>
                    <div className="w-32 flex justify-end">
                        <span className="" >{currencyFormat(unit.price)}</span>
                    </div>
                    <div className="w-32 flex justify-end">
                        <span>{currencyFormat(unit.price! * unit.qty!)}</span>
                    </div>
                </div>
            )}
            <div className="w-14" />
            {/* <button onClick={onDelete} className="w-14 flex justify-end">
                <IconBase className="text-end" icon="delete-outline" color={Colors.gray[400]} size={16} />
            </button> */}
        </div>
    </div>

})