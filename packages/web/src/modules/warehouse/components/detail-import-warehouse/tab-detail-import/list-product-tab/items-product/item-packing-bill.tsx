import { INVENTORY_IMPORT_STATUS } from "core-model";
import { useDetailImportWarehousesContext } from "core-modules";
import { PackingWarehouseModelExtend } from "core-server";
import { observer } from "mobx-react";
import moment from "moment";
import { useTranslation } from "react-i18next";
import { Colors } from "web-assets";
import { IconBase } from "web-components";
import { ItemPackageDefault } from "./sub-items/package-default";

interface IProps {
    index: number;
    item: PackingWarehouseModelExtend;
    context?: any;
}

export const ItemPackingBill = observer(({ index, item, context }: IProps) => {
    const [t, i18n, ready] = useTranslation('warehouse', { keyPrefix: 'create_warehouse' });
    const {detail} = useDetailImportWarehousesContext();

    return (
        <div className={'w-full flex flex-col'}>
            {item.type_temp != "other" && <div className="flex flex-row justify-between items-center border-b px-3 h-12 flex-none">
                <div className="flex-none flex flex-col py-2 ">
                    <span className="font-medium">{item.code}</span>
                    <span className="text-gray-700 text-xs">{t("packing_expried_date")}: {moment(item.due_date).format('HH:mm DD/MM/YYYY')}</span>
                </div>
                <button className="">
                    {detail.step == INVENTORY_IMPORT_STATUS.STATUS_NEW && <IconBase icon="delete-outline" size={16} color={Colors.gray[500]} />}
                </button>
            </div>}
            {item.type_temp == "other" && <div className="flex flex-row justify-between items-center border-b px-3 h-12 flex-none">
                <div className="flex-none flex flex-col py-2 ">
                    <span className="font-medium">{t("other_product")}</span>
                </div>
            </div>}
            <div className="flex flex-col">
                {item.packages?.map((obj, i) =>
                    <ItemPackageDefault key={i} index={i} item={obj} />
                )}
            </div>
        </div >
    );
})
