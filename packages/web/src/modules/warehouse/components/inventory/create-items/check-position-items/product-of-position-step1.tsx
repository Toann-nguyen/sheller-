import { useCreateInventorysContext } from "core-modules";
import { InventoryProductModel } from "core-server";
import Barcode from "react-barcode";
import { useTranslation } from "react-i18next";
import { ImageView } from "web-components";

interface IProps {
    item?: InventoryProductModel,
    context?: any
    index?: any
}

export const ProductOfPositionStep1 = ({ item, index }: IProps) => {
    const { data } = useCreateInventorysContext()
    const [t, i18n, ready] = useTranslation('inventory', { keyPrefix: 'create_inventory' });
    return (
        <div className="w-full px-3 py-2 flex flex-row items-start justify-around border-b-[1px]">
            <div className="flex-[3] flex flex-row">
                {data.isShowProduct && <span className="mr-4">{index + 1}</span>}
                <ImageView className="w-[72px] h-[40px] object-cover mr-2" id={item?.image_ids && item?.image_ids[0]} />
                <div className="flex flex-col space-y-1">
                    <span className="text-lmd font-medium text-black line-clamp-1">{"HP Pavilion 15-eh2560nd Laptop - HP Store Nederland"}</span>
                    <span className="text-lxs">SKU: {"1TJ82UA#ABA"}</span>
                </div>
            </div>
            <div className="flex-[2] flex flex-col items-center">
                <span className="text-gray-900 text-lmd font-medium">4 Chiếc, 2 Thùng</span>
                <span className="text-gray-400 text-lsm">{t("stock_on_system")}: 11:00 21/04/2023</span>
            </div>
            <div className="flex-1 165px] h-full flex flex-col items-center">
                <Barcode value={item?.barcode || "11111111"} width={0.8} height={44} displayValue={false} margin={0} marginLeft={undefined} marginRight={undefined} />
                <span className="text-lsm font-normal">{item?.barcode || "11111111"}</span>
            </div>
        </div>
    )
}