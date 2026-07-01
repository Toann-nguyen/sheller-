import classNames from "classnames";
import { WarehouseImportProductsContextType } from "core-modules";
import { ExportWarehouseModelExtend, PackingWarehouseModelExtend } from "core-server";
import { observer } from "mobx-react";
import moment from "moment";
import { useContext } from "react";
import { useTranslation } from "react-i18next";
import { Colors } from "web-assets";
import { IconBase } from "web-components";
import { ItemPackageDefaultStep1 } from "./items-default/item-package-default-step1";

interface IProps {
    index: number;
    item: PackingWarehouseModelExtend | ExportWarehouseModelExtend;
    context?: any;
}

export const ItemPackageInPackingBillStep1 = observer(({ index, item, context }: IProps) => {
    const [t, i18n, ready] = useTranslation('warehouse', { keyPrefix: 'create_warehouse' });
    const { onDeleteItem } = useContext(context) as WarehouseImportProductsContextType;
    const onDelete = () => {
        onDeleteItem(item)
    }
    return (
        <div className={classNames('w-full flex flex-col ', { "mt-1": index == 0 })}>

            {item.type_temp != "other" && <div className="flex flex-row justify-between items-center border-b px-3 h-12 flex-none bg-gray-50">
                <div className="flex-none flex flex-col py-2 ">
                    <span className="font-medium">{item.code}</span>
                    <span className="text-gray-700 text-xs">{t("packing_expried_date")}: {moment(item.created_at).format('HH:mm DD/MM/YYYY')}</span>
                </div>
                <button onClick={onDelete} className="">
                    <IconBase icon="delete-outline" size={16} color={Colors.gray[500]} />
                </button>
            </div>}
            {item.type_temp == "other" && <div className="flex flex-row justify-between items-center border-b px-3 h-12 flex-none bg-gray-50">
                <div className="flex-none flex flex-col py-2 ">
                    <span className="font-medium">{t("other_product")}</span>
                </div>
            </div>}

            <div className="flex flex-col">
                {item.packages?.map((obj, i) =>
                    <ItemPackageDefaultStep1 key={i} index={i} item={obj} parent={item} />
                )}
            </div>
        </div >
    );
})
