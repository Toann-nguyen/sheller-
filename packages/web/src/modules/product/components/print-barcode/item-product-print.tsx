import { currencyFormat, currencyFormatToInt } from "core-common";
import { PrintBarcodeProductsContextType } from "core-modules";
import { ItemPrintProducts } from "core-server";
import { observer } from "mobx-react";
import { useContext, useRef } from "react";
import { useTranslation } from "react-i18next";
import { Colors } from "web-assets";
import { isNumeric } from "web-common";
import { IconBase, ImageView, InputEditing } from "web-components";

interface IProps {
    index: number;
    item: ItemPrintProducts;
    context: any;
}

export const ItemProductPrint = observer(({ index, item, context }: IProps) => {
    const [t] = useTranslation('product', { keyPrefix: 'print_barcode_product' });
    const { dataPrint } = useContext(context) as PrintBarcodeProductsContextType;
    const refInputQty = useRef<any>();
    const refInputPrice = useRef<any>();

    const changQty = (value) => {
        item!.tem_qty = value;
        if (item?.tem_qty && !isNumeric(item?.tem_qty)) {
            item!.tem_qty = 0;
            setTimeout(() => {
                refInputQty.current?.clearInput();
            }, 200)
        } else {
            console.log(value, "value")
            item!.tem_qty = Number(value);
        }
        return item?.tem_qty;
    }
    const changPrice = (value) => {
        item!.price = value;
        if (item?.price && !currencyFormat(item?.price)) {
            item!.price = 0;
            setTimeout(() => {
                refInputPrice.current?.clearInput();
            }, 200)
        } else {
            item!.price = item!.price = currencyFormatToInt(value);
        }
        return item?.price;
    }

    return (
        <div className="w-full flex flex-row px-3 py-2 border-b border-gray-100">
            <div className="w-[60px] flex-none">
                <span className="text-lmd text-black">{index + 1}</span>
            </div>
            <div className="flex-1 flex flex-row space-x-[6px]">
                {item?.product?.image_ids && item?.product?.image_ids?.length > 0 ?
                    <ImageView id={item?.product?.image_ids[0]} className='object-contain w-[72px] h-[42px] aspect-[16/9]' />
                    :
                    <img src={item?.product?.logo} className='object-contain w-[72px] h-[42px] aspect-[16/9]' />
                }
                <div className="flex flex-col">
                    <span className='font-medium text-black text-lmd'>{item?.product?.name}</span>
                    <span className='text-lxs text-black'>{t('sku')}: {item?.product?.sku}</span>
                </div>
            </div>
            <div className="flex-1">
                <span className="text-lmd text-black">{item?.product?.barcode}</span>
            </div>
            <div className="flex-1 flex justify-end">
                <div className="px-4 flex flex-col">
                    <InputEditing
                        ref={refInputQty}
                        className="text-right"
                        onChange={(value) => changQty(value)}
                        value={String(item?.tem_qty || "")}
                    />
                    {item?.err_qty && <span className=' font-normal text-lsm text-red-300'>{t(item?.err_qty)}</span>}
                </div>
            </div>
            <div className="flex-1 flex justify-end">
                <div className="px-4 flex flex-col">
                    <InputEditing
                        ref={refInputPrice}
                        className="text-right"
                        onChange={(value) => changPrice(value)}
                        value={String(item?.price) !== "0" ? currencyFormat(item?.price) : ""}
                    />
                    {item?.err_price && <span className=' font-normal text-lsm text-red-300'>{t(item?.err_price)}</span>}
                </div>
            </div>
            <div className="w-[60px] flex-none flex justify-center items-start">
                <button onClick={() => dataPrint!.products = dataPrint?.products?.filter(x => x != item) || []}>
                    <IconBase icon="delete-outline" size={16} color={Colors.gray[400]} />
                </button>
            </div>
        </div>
    )
})