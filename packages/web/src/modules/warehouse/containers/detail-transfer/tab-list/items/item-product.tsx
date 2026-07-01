import { ITranderProduct } from "core-server";
import { observer } from "mobx-react";
import Barcode from "react-barcode";
import { useTranslation } from "react-i18next";
import { ImageView } from "web-components";

interface IProps {
    index: number;
    item: ITranderProduct;
    context: any;
}

export const ItemProduct = observer(({ index, item, context }: IProps) => {
    const [t, i18n, ready] = useTranslation('transfer', { keyPrefix: 'create_transfer' });
    return (
        <div className="flex flex-col w-full border-b py-2 ">
            <div className=" px-3 py-2 flex space-x-2 w-full items-center justify-center">
                {item.image_ids && item.image_ids?.length > 0 ?
                    <ImageView id={item.image_ids[0]} className="w-20 h-12 border object-contain" />
                    :
                    <div className="w-20 h-12 flex justify-center items-center">
                        <img src="/images/logo.png" />
                    </div>
                }
                <div className="flex flex-col w-1/3">
                    <span className="font-medium">{item.name}</span>
                    <span className="text-xs text-gray-700">{t("sku")} {item.sku}</span>
                </div>
                <div className="w-1/4 flex-none">
                    <Barcode background="transparent" format="CODE128" value={item.barcode!} width={0.9} height={30} fontSize={10} />
                </div>
                <div className="w-1/5 flex flex-col justify-center items-center">
                    <span>{t("quantity_expected")}</span>
                    <div className="flex flex-col items-start" onClick={(e) => {
                        e.stopPropagation()
                    }}>
                        {item?.expected_qty?.map((obj, i) =>
                            <div key={i} className="flex flex-col items-center">
                                <div className="flex space-x-2">
                                    <span> {obj.qty} </span>
                                    <span>{obj.counting_unit_name}</span>
                                </div>
                            </div>
                        )}
                    </div>
                </div>
                <div className="w-1/5 items-end flex justify-end">
                </div>
            </div>
        </div>
    );
})
