import { PackingOrderExtends, PackingPackageModel } from "core-server";
import { observer } from "mobx-react";
import Barcode from "react-barcode";
import { useTranslation } from "react-i18next";
import { IconBase, ImageView } from "web-components";

interface IProps {
    pack: PackingPackageModel;
    item: PackingOrderExtends
}

export const ListProductNoPackage = observer(({ pack, item }: IProps) => {
    const [t, i18n, ready] = useTranslation('warehouse-packing', { keyPrefix: 'create_packing' });

    const renderItemProduct = (product, index) => {
        return <button key={index} className="px-3 flex w-full items-center border-b py-2 justify-between">
            <div className="flex flex-row space-x-2 w-1/2 items-center">
                {product.image_ids && product.image_ids?.length > 0 ?
                    <ImageView id={product.image_ids[0]} className="w-16 h-9" />
                    :
                    <div className="w-16 h-9 flex justify-center items-center">
                        <img src={"/images/logo.png"} />
                    </div>
                }
                <div className="flex flex-col items-start">
                    <span className="font-medium line-clamp-1">{product.name}</span>
                    <span className="text-xs text-gray-700">SKU: {product.sku} </span>
                </div>
            </div>
            <Barcode value={product.barcode || product.sku} height={36} width={1} fontSize={12} />
            <div className="flex-none w-1/6 flex flex-col ">
                {product.qty_packing!.map(temp => {
                    if (temp.qty > 0) {
                        return <div className="space-x-1">
                            <span> {temp.qty}</span>
                            <span> {temp.counting_unit_name}</span>
                        </div>
                    }
                    return null
                }
                )}
            </div>
        </button>
    }
    let lst = item.sales_order_items?.filter(x => x.qty_packing.some(temp => temp.qty! > 0))
    return <div>
        <div className="py-1 px-3 bg-gray-50">
            <span className="text-gray-700 text-xs">{t("warning_product_not_pack")}</span>
        </div>
        {lst?.map((product, index) =>
            renderItemProduct(product, index)
        )}
        {lst?.length === 0 &&
            <div className="flex flex-col items-center justify-center h-40">
                <IconBase icon="product-outline" size={40} />
                <span>{t("no_product")}</span>
            </div>
        }
    </div>
})