import { ProductPackingReqExtends } from "core-server";
import { observer } from "mobx-react";
import { useTranslation } from "react-i18next";
import { ImageView } from "web-components";

interface IProps {
    obj: ProductPackingReqExtends;
}
export const ItemProduct = observer(({ obj }: IProps) => {
    const [t, i18n, ready] = useTranslation('warehouse-packing', { keyPrefix: 'create_packing' });
    const renderTotalQuantity = (item) => {
        let total = 0;
        let ratio: number = 0;
        obj.request_qty.forEach((temp) => {
            let unit = obj.counting_units.find(x => x.id === temp.counting_unit_id); 
            if (unit) {
                ratio = obj.counting_units[obj.counting_units.length - 1].ratio! / unit.ratio!;
                total += temp.qty! * ratio;
            }
        })
        return <span> {item.qty! * total} {item.counting_unit_name}</span>
    }

    return <>
        {obj.ingredient_products?.map((product, index) => (
            <div key={Math.random()} className=" justify-center w-full flex px-3 py-2 items-center">
                <div className="w-1/2 flex space-x-2">
                    <ImageView src="/images/logo.png" className="w-20 h-12 border object-cover" />
                    <div className=" flex flex-col ">
                        <span className="font-medium text-lmd ">
                            {product.product_name}</span>
                        <span className="text-lxs text-gray-700">{t("sku")} {product.product_sku}</span>
                    </div>
                </div>
                <div className="w-1/3 flex flex-col justify-center items-center">
                    <span className="text-gray-500 text-lxs">{t("combo_one")}</span>
                    {product.quantity.map((item, index) =>
                        <div key={index}>
                            <span> {item.qty} {item.counting_unit_name}</span>
                        </div>
                    )}
                </div>
                <div className="w-1/3 flex flex-col justify-center items-center">
                    <span className="text-gray-500 text-lxs">{t("qty_package")}</span>
                    {/* <span> {product.quantity! * obj.request_qty} {product.counting_unit_name}  </span> */}
                    {product.quantity.map((item, index) =>
                        <div key={index}>
                            {renderTotalQuantity(item)}
                        </div>
                    )}
                </div>
            </div>
        ))}
    </>
})