import { ProductImportExtends } from "core-server";
import { observer } from "mobx-react";
import Barcode from "react-barcode";
import { useTranslation } from "react-i18next";
import { ImageView } from "web-components";

interface IProps {
    index: number;
    item: ProductImportExtends;
}

export const ItemProductViewModeStep1 = observer(({ index, item }: IProps) => {
    const [t, i18n, ready] = useTranslation('warehouse', { keyPrefix: 'create_warehouse' });

    return (
        <div className="flex flex-row space-x-2 w-full items-center border-b px-3 py-2" >
            {item.image_ids && item.image_ids?.length > 0 ?
                <ImageView id={item.image_ids[0]} className="w-16 h-9" />
                :
                <div className="w-16 h-9 flex justify-center items-center">
                    <img src={'/images/logo.png'} />
                </div>
            }
            <div className="flex flex-col flex-1">
                <span className="font-medium">{item.name}</span>
                <span className="text-xs text-gray-700">SKU: {item.sku}</span>
            </div>
            <div className='flex flex-row flex-[0.5] justify-center'>
                <Barcode value={item?.barcode || item.sku || ""} width={1} height={28} displayValue={true} fontSize={10} marginLeft={0} />
            </div>
            <div className="flex-1 text-center flex flex-col">
                <span>{t("quantity")}</span>
                <div className="flex flex-row items-center justify-center space-x-2">
                    <div className="flex flex-col">
                        {item.expected_quantity?.map((itemUnit, index) => (
                            <div className="flex flex-row space-x-1" key={index}>
                                <span>{itemUnit?.quantity}</span>
                                <span>{itemUnit?.unit?.name}</span>
                            </div>
                        ))}
                    </div>
                </div>
            </div>
        </div>
    );
})
