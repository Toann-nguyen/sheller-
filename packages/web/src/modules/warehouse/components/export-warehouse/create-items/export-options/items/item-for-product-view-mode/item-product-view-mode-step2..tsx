import { useCreateExportWarehousesContext } from "core-modules";
import { ProductExportExtends } from "core-server";
import { observer } from "mobx-react";
import Barcode from "react-barcode";
import { useTranslation } from "react-i18next";

interface IProps {
    index: number;
    item: ProductExportExtends;
}

export const ItemProductViewModeStep2 = observer(({ index, item }: IProps) => {
    const [t, i18n, ready] = useTranslation('warehouse', { keyPrefix: 'create_warehouse' });
    const { data } = useCreateExportWarehousesContext();
    let result = data.quantityInWarehouse.find(x => x.product_id == item.product_id);
    
    return (
        <div className="flex flex-row items-start px-3 w-full border-b" >
            <span className="w-10 pt-2">{index + 1}</span>
            <div className="flex-1">
                <Barcode value={item.barcode || ""} height={28} width={1} marginLeft={0} fontSize={12} />
            </div>
            <div className="flex flex-col w-[300px] flex-[2] space-y-1 p-2">
                <span className="font-medium text-lmd">{item.name}</span>
                <span className="text-xs text-gray-700">SKU: {item.sku}</span>
            </div>
            <div className="flex-[1] p-2 flex flex-col border-x">
                <span className="text-gray-500 text-lmd">{t("need_export")}</span>
                {item.qty_export?.map((itemUnit, index) => (
                    <div className="flex flex-row space-x-1 font-medium" key={index}>
                        <span>{itemUnit?.quantity}</span>
                        <span>{itemUnit?.unit?.name}</span>
                    </div>
                ))}
            </div>
            <div className="flex flex-col flex-[1] p-2">
                <span className="text-gray-500 text-lmd">{t("check_real")}</span>
                {item.real_qty_export?.map((itemUnit, index) => (
                    <div className="flex flex-row space-x-4 font-medium" key={index}>
                        <span>{itemUnit?.quantity}</span>
                        <span>{itemUnit?.unit?.name}</span>
                    </div>
                ))}
                {(!result || result.qty < item.quantityChildUnit?.qty!) &&
                    <div className="text-red-400">
                        {t("error_quantity_in_warehouse")} ({t("in_warehose")} {result?.qty || 0} {result?.counting_unit_name})
                    </div>
                }
            </div>
        </div>
    );
})
