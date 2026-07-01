import { SaleOrderItemExtend } from "core-server"
import { observer } from "mobx-react"
import Barcode from "react-barcode"
import { useTranslation } from "react-i18next"
import { ImageView } from "web-components"

interface IProps {
    item: SaleOrderItemExtend
}

export const ItemProductView = observer(({ item }: IProps) => {
    const [t, i18n, ready] = useTranslation('warehouse-packing', { keyPrefix: 'create_packing' });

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
                <span>{t("quantity")}: {item.quantity!.map(temp => <div>
                    <span> {temp.qty_ordered}</span>
                    <span> {temp.counting_unit_name}</span>
                </div>
                )}</span>
            </div>
        </div>
    </div>
})
