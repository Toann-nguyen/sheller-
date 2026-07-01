import { ExtenSaleOrderItem } from "core-server";
import { observer } from "mobx-react";
import Barcode from "react-barcode";
import { useTranslation } from "react-i18next";
import { ImageView } from "web-components";

interface IProps {
    index: number;
    item: ExtenSaleOrderItem;
}

export const ItemProductInOrderExport = observer(({ index, item }: IProps) => {
    const [t, i18n, ready] = useTranslation('warehouse', { keyPrefix: 'create_warehouse' });
    return (
        <div className="flex flex-col w-full py-2 px-3 space-y-1 border-b">
            <div className="w-full flex flex-row items-start">
                <span className="font-medium w-8">{index + 1}</span>
                <div className="flex flex-1 flex-row space-x-2" >
                    {item.image_ids && item.image_ids?.length > 0 ?
                        <ImageView id={item.image_ids[0]} className="w-16 h-9" />
                        :
                        <div className="w-16 h-9 flex justify-center items-center">
                            <img src={"/images/logo.png"} />
                        </div>
                    }
                    <div className="flex flex-col flex-1">
                        <span className="font-medium">{item.name}</span>
                        <span className="text-xs text-gray-700">SKU: {item.sku}</span>
                    </div>
                </div>
                <div className="flex-1 flex justify-center">
                    <Barcode value={item?.barcode || ""} width={0.8} height={28} fontSize={10} displayValue={true} margin={0} />
                </div>
                <div className="flex flex-col flex-1 justify-center items-center">
                    {item.quantity?.map((el, index) => (
                        <div key={index} className=" flex flex-row space-x-1">
                            <span>{el.qty_ordered}</span>
                            <span>{el.counting_unit_name}</span>
                        </div>
                    ))}
                </div>
            </div>
        </div>
    );
})
