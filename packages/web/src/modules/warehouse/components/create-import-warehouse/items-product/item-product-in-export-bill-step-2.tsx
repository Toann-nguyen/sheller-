import classNames from "classnames";
import { ExportWarehouseModelExtend } from "core-server";
import { observer } from "mobx-react";
import moment from "moment";
import { useTranslation } from "react-i18next";
import { SubItemInExportBillStep2 } from "./items-default/sub-item-in-export-bill-step2";

interface IProps {
    index: number;
    item: ExportWarehouseModelExtend;
    context?: any;
}

export const ItemProductInBExportBillStep2 = observer(({ index, item, context }: IProps) => {
    const [t, i18n, ready] = useTranslation('warehouse', { keyPrefix: 'create_warehouse' });

    return (
        <div onClick={() => window.eventEmiter.emit('hide_menu')} className={classNames('w-full flex flex-col')}>
            {item.type_temp != "other" && <div className="flex flex-row justify-between items-center border-b px-3 h-12 flex-none bg-gray-50">
                <div className="flex-none flex flex-col py-2 ">
                    <span className="font-medium">{item.code}</span>
                    <span className="text-gray-700 text-xs">{t("created_at_order")}: {moment(item.created_at).format('HH:mm DD/MM/YYYY')}</span>
                </div>
            </div>}
            {item.type_temp == "other" && <div className="flex flex-row justify-between items-center border-b px-3 h-12 flex-none bg-gray-50">
                <div className="flex-none flex flex-col py-2 ">
                    <span className="font-medium">{t("other_product")}</span>
                </div>
            </div>}
            <div className="flex flex-col">
                {item.products?.map((obj, i) =>
                    <SubItemInExportBillStep2 key={i} item={obj} parent={item} index={i} />
                )}
            </div>
        </div >
    );
})
