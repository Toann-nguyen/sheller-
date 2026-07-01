import { ISaleOrderItem } from "core-server"
import { observer } from "mobx-react"
import { useTranslation } from "react-i18next"
import { ImageView } from "web-components"

interface Iprops {
    item?: ISaleOrderItem
}

export const ItemProductDetail = observer(({ item }: Iprops) => {
    const [t] = useTranslation("accountant", { keyPrefix: "receipt_bill" });
    return (
        <div className="flex flex-row space-x-3 w-full border-b border-gray-100 p-2">
            {item?.image_ids && item?.image_ids?.length > 0 ?
                <ImageView id={item.image_ids[0]} className="w-20 h-12 border object-contain" />
                :
                <div className="w-20 h-12 flex justify-center items-center">
                    <img src="/images/logo.png" />
                </div>
            }
            <div className="flex flex-col space-y-1 flex-[2]">
                <span>{item?.name}</span>
                <span>SKU: {item?.sku}</span>
                <span>Barcode: {item?.barcode}</span>
            </div>
            <div className="flex flex-col flex-1">
                <span className="text-xs text-gray-600">{t("unit")}</span>
                {item?.counting_units?.map((item, index) =>
                    <span key={index}>{item.name}</span>
                )}
            </div>
            <div className="flex flex-col flex-1">
                <span className="text-xs text-gray-600">{t("quantity")}</span>
                {item?.quantity?.map((item, index) =>
                    <span key={index}>{item.qty_ordered}</span>
                )}
            </div>
        </div>
    )
})
