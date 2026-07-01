import { NewProductExtends } from "core-server"
import { observer } from "mobx-react"
import Barcode from "react-barcode"
import { useTranslation } from "react-i18next"
import { ImageView } from "web-components"
import { ItemProductStep1 } from "./item-product-step1"

interface IProps {
    item: NewProductExtends
}

export const ItemProductView = observer(({ item }: IProps) => {
    const [t, i18n, ready] = useTranslation('warehouse-packing', { keyPrefix: 'create_packing' });
    const renderTotalQuantity = (obj) => {
        let total = 0;
        let ratio: number = 0;
        if (!item.counting_units) return null;
        const lastUnitRatio = item.counting_units![item.counting_units!.length - 1].ratio;
        for (let i = 0; i < item.qty_product.length; i++) {
            const temp = item.qty_product[i];
            const unit = item.counting_units!.find(x => x.id === temp.counting_unit_id);
            if (unit) {
                ratio = lastUnitRatio! / unit.ratio!;
                total += temp.qty! * ratio;
            }
        }
        return <span> {obj.qty * total} {obj.counting_unit_name}</span>;
    }
    return <div className="px-3 py-2 w-full border-b">
        <div className="flex flex-row space-x-2 w-full items-center" >
            {item.image_ids && item.image_ids?.length > 0 ?
                <ImageView id={item.image_ids[0]} className="w-16 h-9" />
                :
                <div className="w-16 h-9 flex justify-center items-center">
                    <img src={"/images/logo.png"} />
                </div>
            }
            <div className="flex flex-col w-1/2">
                <span className="font-medium">{item.name}</span>
                <span className="text-xs text-gray-700">SKU: {item.sku}</span>
            </div>
            <div className="flex-1 ">
                <Barcode format="CODE128" value={item.sku || ""} width={1} height={20} fontSize={10} />
            </div>
            <div className="flex-1 flex flex-col text-left text-gray-900">
                <div>{t("quantity")}: {item.qty_product?.map(temp => <div>
                    <span> {temp.qty}</span>
                    <span> {temp.counting_unit_name}</span>
                </div>
                )}</div>
            </div>
        </div>
        <ItemProductStep1 obj={item} renderTotalQuantity={renderTotalQuantity} />
    </div>
})
