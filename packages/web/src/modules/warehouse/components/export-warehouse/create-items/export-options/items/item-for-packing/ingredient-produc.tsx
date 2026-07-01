import { IngredientProductModel } from "core-model";
import { useCreateExportWarehousesContext } from "core-modules";
import { observer } from "mobx-react";
import { useTranslation } from "react-i18next";
import { ImageView } from "web-components";

interface Iprops {
    item: IngredientProductModel
}

export const IngredientProduct = observer(({ item }: Iprops) => {
    const { t, i18n, ready } = useTranslation('warehouse', { keyPrefix: 'create_warehouse' });
    const { data } = useCreateExportWarehousesContext();

    let resultCheckExport = data.listIngredientProducts.find(x => x.product_id === item.product_id);
    let resultQuantityInWarehouse = data.quantityInWarehouse.find(x => x.product_id == item.product_id);

    return (
        <div className="w-full flex flex-row border-b border-gray-100 bg-blue-50">
            <div className="w-20"></div>
            <div className="w-4/12 flex-none py-2">
                <div className="flex flex-row space-x-2">
                    {item.product_image_ids && item.product_image_ids?.length > 0 ?
                        <ImageView id={item.product_image_ids[0]} className="w-[72px] h-[42px]" />
                        :
                        <div className=" w-[72px] h-[42px] flex justify-center items-center border">
                            <img src={"/images/logo.png"} className="object-cover" />
                        </div>
                    }
                    <div className="flex flex-col text-left">
                        <span className="text-lmd font-medium text-black mb-1">{item.product_name}</span>
                        <span className="text-lxs mb-[2px]">SKU: {item.product_sku}</span>
                        <span className="text-lxs mb-[2px]">{t('barcode')}: {item.product_barcode}</span>
                    </div>
                </div>
            </div>
            <div className="flex flex-row w-full border-l">
                <div className="flex-[0.3] py-2 px-3 flex flex-col">
                    <span className="text-gray-500 text-lmd">{t("need_export")}</span>
                    <div className="flex flex-col">
                        {item.quantity?.map((itemUnit, index) => (
                            <span key={index} className="font-medium">{itemUnit.qty} {itemUnit.counting_unit_name}</span>
                        ))}
                    </div>
                </div>
                <div className="flex-[2] h-full py-2 px-3 flex flex-col border-l">
                    {(!resultQuantityInWarehouse || resultQuantityInWarehouse.qty < resultCheckExport?.quantityChildUnit?.qty!) &&
                        <div className="text-red-400 flex flex-col">
                            <span>{t("error_quantity_in_warehouse")}</span>
                            <span>({t("in_warehose")} {resultQuantityInWarehouse?.qty || 0} {resultQuantityInWarehouse?.counting_unit_name})</span>
                        </div>
                    }
                </div>
            </div>
        </div>
    )
})  
