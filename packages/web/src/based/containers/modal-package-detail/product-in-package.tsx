import Barcode from "react-barcode";
import { useTranslation } from "react-i18next";
import { ImageView } from "web-components";

interface IProps {
    item: any
}

export const ProductInPackage = ({ item }: IProps) => {
    const [t, i18n, ready] = useTranslation('warehouse', { keyPrefix: 'create_warehouse' });
    return (
        <div className="w-full flex flex-row items-center border-b py-1 px-3 space-x-4" >
            <div className="flex-[2] ">
                <div className="flex flex-col">
                    <div className="flex flex-row space-x-[6px]">
                        {item.image_ids && item.image_ids?.length > 0 ?
                            <ImageView id={item.image_ids[0]} className="w-16 h-9" />
                            :
                            <div className="w-16 h-9 flex justify-center items-center">
                                <img src={"/images/logo.png"} className="object-cover" />
                            </div>
                        }
                        <div className="flex flex-col w-full text-left">
                            <span className="text-lmd font-medium text-black mb-1">{item.product_name}</span>
                            <span className="text-lxs mb-[2px]">SKU: {item.product_sku}</span>
                        </div>
                    </div>
                </div>
            </div>
            <div className="flex-1 flex flex-col">
                <Barcode value={item.product_barcode || item.product_sku || ""} width={1} height={28} displayValue={true} fontSize={12} marginLeft={0} />
            </div>

            <div className="flex-1 flex flex-col justify-center items-center">
                <span className="text-xs text-gray-500">{t("quantity")}</span>
                {item.real_qty && item.real_qty?.length > 0 && item.real_qty?.map((itemUnit, index) => (
                    <span key={index} className="text-md font-medium text-black">{itemUnit.qty} {itemUnit.counting_unit_name}</span>
                ))}
            </div>
        </div >
    )
}


