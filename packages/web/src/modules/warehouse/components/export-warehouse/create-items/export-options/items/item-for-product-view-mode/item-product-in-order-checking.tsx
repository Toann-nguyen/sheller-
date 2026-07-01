import { useCreateExportWarehousesContext } from "core-modules";
import { ExtenSaleOrderItem } from "core-server";
import { observer } from "mobx-react";
import Barcode from "react-barcode";
import { useTranslation } from "react-i18next";
import { ImageView } from "web-components";

interface IProps {
    index: number;
    obj: ExtenSaleOrderItem;
}

export const ItemProductViewInOrderExport = observer(({ index, obj }: IProps) => {
    const [t, i18n, ready] = useTranslation('warehouse', { keyPrefix: 'create_warehouse' });
    const { data } = useCreateExportWarehousesContext();
    let result = data.quantityInWarehouse.find(x => x.product_id == obj.product_id);

    return (
        <div className="flex flex-col w-full py-2 px-3 space-y-1 border-b">
            <div className="w-full flex flex-row items-start">
                <span className="font-medium w-8">{index + 1}</span>
                <div className="flex flex-1 flex-row space-x-2" >
                    {obj.image_ids && obj.image_ids?.length > 0 ?
                        <ImageView id={obj.image_ids[0]} className="w-16 h-9" />
                        :
                        <div className="w-16 h-9 flex justify-center items-center">
                            <img src={"/images/logo.png"} />
                        </div>
                    }
                    <div className="flex flex-col flex-1">
                        <span className="font-medium">{obj.name}</span>
                        <span className="text-xs text-gray-700">SKU: {obj.sku}</span>
                    </div>
                </div>
                <div className="flex-1 flex justify-center">
                    <Barcode value={obj?.barcode || ""} width={0.8} height={28} fontSize={10} displayValue={true} margin={0} />
                </div>
                <div className="flex flex-row flex-1 justify-center items-center">
                    <div className="flex-[1] p-2 flex flex-col border-x">
                        <span className="text-gray-500 text-lmd">{t("need_export")}</span>
                        {obj.quantity?.map((itemUnit, index) => (
                            <div className="flex flex-row space-x-1 font-medium" key={index}>
                                <span>{itemUnit?.qty_ordered}</span>
                                <span>{itemUnit?.counting_unit_name}</span>
                            </div>
                        ))}

                    </div>
                    <div className="flex flex-col flex-[1] p-2">
                        <span className="text-gray-500 text-lmd">{t("check_real")}</span>
                        {obj.real_qty_export?.map((itemUnit, index) => (
                            <div className="flex flex-row space-x-4 font-medium" key={index}>
                                <span>{itemUnit?.quantity}</span>
                                <span>{itemUnit?.unit?.name}</span>
                            </div>
                        ))}
                        {(!result || result.qty < obj.quantityChildUnit?.qty!) &&
                            <div className="text-red-400">
                                {t("error_quantity_in_warehouse")} ({t("in_warehose")} {result?.qty || 0} {result?.counting_unit_name})
                            </div>
                        }
                    </div>
                </div>
            </div>
        </div>
    );
})
