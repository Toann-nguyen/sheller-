import { useCreateInventorysContext } from "core-modules";
import { InventoryProductModel } from "core-server";
import { observer } from "mobx-react";
import Barcode from "react-barcode";
import { useTranslation } from "react-i18next";
import { ImageView } from "web-components";
interface IProps {
    item?: InventoryProductModel,
    index?: any
}

export const ProductInTransitionBillAtProuctViewMode = observer(({ item, index }: IProps) => {
    const { data } = useCreateInventorysContext()
    const [t, i18n, ready] = useTranslation('inventory', { keyPrefix: 'create_inventory' });
    return (
        <div className="flex flex-row space-x-2 w-full items-start border-b px-3 py-2" >
            <span className="w-10">{index + 1}</span>
            {item?.image_ids && item?.image_ids?.length > 0 ?
                <ImageView id={item?.image_ids[0]} className="w-16 h-9" />
                :
                <div className="w-16 h-9 flex justify-center items-center">
                    <img src={'/images/logo.png'} />
                </div>
            }
            <div className="flex flex-col flex-1">
                <span className="font-medium">{item?.name}</span>
                <span className="text-xs text-gray-700">SKU: {item?.sku}</span>
            </div>
            <div className='flex flex-row flex-[1] justify-center'>
                {item?.barcode && <Barcode value={item?.barcode} width={1} height={28} displayValue={true} fontSize={10} margin={0} />}
            </div>
            <div className="flex-[0.5] text-center flex flex-col">
                <span>{t("quantity")}</span>
                {item?.expected_quantity?.map((el, index) => (
                    <span key={index} className="text-gray-900 text-lmd font-medium">{el.quantity} {el.unit?.name}</span>
                ))}
            </div>
            <div className="flex-[0.5] text-center flex flex-col">
                <span>{t("checking_result")}</span>
                {item?.real_qty_checking?.map((el, index) => (
                    <span key={index} className="text-gray-900 text-lmd font-medium">{el.quantity} {el.unit?.name}</span>
                ))}
            </div>
        </div>
    )
})