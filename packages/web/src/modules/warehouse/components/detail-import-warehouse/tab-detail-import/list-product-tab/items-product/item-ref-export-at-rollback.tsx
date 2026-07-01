import { ExportWarehouseModelExtend } from "core-server";
import { observer } from "mobx-react";
import moment from "moment";
import { useTranslation } from "react-i18next";
import { Colors } from "web-assets";
import { IconBase } from "web-components";
import { ItemProductDefault } from "./sub-items/product-default";

interface IProps {
    index: number;
    item: ExportWarehouseModelExtend;
    context?: any;
}

export const ItemRefExportBillAtRollbackStep2 = observer(({ index, item, context }: IProps) => {
    const [t, i18n, ready] = useTranslation('warehouse', { keyPrefix: 'create_warehouse' });

    return (
        <div className={'w-full flex flex-col '}>
            <div className="flex flex-row justify-between items-center border-b px-3 h-12 flex-none">
                <div className="flex-none flex flex-col py-2 ">
                    <span className="font-medium">#{item.code}</span>
                    <span className="text-gray-700 text-xs">{t("created_at_order")}: {moment(item.created_at).format('HH:mm DD/MM/YYYY')}</span>
                </div>
                <button className="">
                    <IconBase icon="delete-outline" size={16} color={Colors.gray[500]} />
                </button>
            </div>
            <div className="flex flex-col space-y-1">
                {item.products?.map((obj, i) =>
                    <ItemProductDefault key={i} index={i} item={obj} />
                )}
            </div>
        </div >
    );
})
