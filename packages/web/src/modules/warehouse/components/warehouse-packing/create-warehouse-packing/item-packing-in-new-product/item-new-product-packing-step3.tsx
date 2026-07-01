import { useCreatePackingWarehousesContext } from "core-modules"
import { ComBoPackingSelected } from "core-server"
import { observer } from "mobx-react"
import Barcode from "react-barcode"
import { useTranslation } from "react-i18next"
import { ImageView } from "web-components"
import { ItemProductStep3 } from "./item-product-step3"

interface IProps {
    item: ComBoPackingSelected
}
export const ItemNewProductPackingStep3 = observer(({ item }: IProps) => {
    const [t, i18n, ready] = useTranslation('warehouse-packing', { keyPrefix: 'create_packing' });
    const { data } = useCreatePackingWarehousesContext()
    return <div className="w-full"
        onClick={() => window.eventEmiter.emit("hide_menu")}>
        {item.type_temp === "other" ?
            <div className=" w-full justify-center bg-gray-50 flex flex-col px-4 space-y-1 py-2 h-[50px]">
                <span className="text-lmd font-medium text-black">{t("other")}</span>
            </div>
            :
            <div className=" w-full justify-center bg-gray-50 flex flex-col px-4 space-y-1 py-2 h-[50px]">
                <div className="flex flex-col">
                    <span className="text-lmd font-medium text-black">{item.code}</span>
                    <span className="text-xs text-gray-700">{item.created_at}</span>
                </div>
            </div>
        }
        {item.products?.map((obj, i) =>
            <div key={i}>
                <div className="flex flex-row items-center bg-gray-50 border-b px-3 py-2 ">
                    <div className="w-1/2 flex space-x-2">
                        {obj.image_ids && obj.image_ids?.length > 0 ?
                            <ImageView id={obj.image_ids[0]} className="w-16 h-9" />
                            :
                            <div className="w-16 h-9 flex justify-center items-center">
                                <img src={"/images/logo.png"} />
                            </div>
                        }
                        <div className="flex flex-col">
                            <span className="font-medium line-clamp-1">{obj.name}</span>
                            <span className="text-xs text-gray-700">{t("sku")} {obj.sku}</span>
                        </div>
                    </div>
                    <div className="w-1/3">
                        <Barcode background="#f6f6f6" value={obj.barcode!} fontSize={10} width={0.7} height={35} />
                    </div>
                    <div className="w-1/3 flex flex-col items-center">
                        <span>{t("need_package_combo")}</span>
                        {/* <span>{obj.quantity}</span> */}
                        {obj.qty_product.map(p => {
                            return <div className="space-x-1">
                                <span> {p.qty} </span>
                                <span> {p.counting_unit_name} </span>
                            </div>
                        })}
                    </div>
                </div>
                <ItemProductStep3 obj={obj} />
            </div>

        )}
    </div>
})