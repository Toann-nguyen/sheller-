import { ExportWarehouseModelExtend, PackingWarehouseModelExtend } from "core-server";
import { observer } from "mobx-react";
import moment from "moment";
import { useTranslation } from "react-i18next";
import { ItemPackageDefaultStep2 } from "./items-default/item-package-default-step2";

interface IProps {
    index: number;
    item: PackingWarehouseModelExtend | ExportWarehouseModelExtend;
    context?: any;
}

export const ItemPackageInPackingBillStep2 = observer(({ index, item, context }: IProps) => {
    const [t, i18n, ready] = useTranslation('warehouse', { keyPrefix: 'create_warehouse' });

    return (
        <div className="w-full flex flex-col">
            <div className={'w-full flex flex-col'}
              
            >
                {item.type_temp != "other" && <div className="flex flex-row justify-between items-center border-b px-3 h-12 flex-none bg-gray-50">
                    <div className="flex-none flex flex-col py-2 ">
                        <span className="font-medium">{item.code}</span>
                        <span className="text-gray-700 text-xs">{t("packing_expried_date")}: {moment(item.due_date).format('HH:mm DD/MM/YYYY')}</span>
                    </div>
                </div>}
                {item.type_temp == "other" && <div className="flex flex-row justify-between items-center border-b px-3 h-12 flex-none bg-gray-50">
                    <div className="flex-none flex flex-col py-2 ">
                        <span className="font-medium">{t("other_product")}</span>
                    </div>
                </div>}
                <div className="flex flex-col">
                    {item.packages?.map((obj, i) =>
                        <ItemPackageDefaultStep2 key={i} index={i} item={obj} />
                    )}
                </div>
            </div >
           
        </div>

    );
})
