import classNames from "classnames";
import { INVENTORY_IMPORT_STATUS } from "core-model";
import { useCreateImportWarehousesContext } from "core-modules";
import { OrderWarehouseModelExtend } from "core-server";
import { observer } from "mobx-react";
import moment from "moment";
import { useTranslation } from "react-i18next";
import { ItemProductOfPurchaseOrderDefaultStep2 } from "./items-default/item-product-of-purchase-order-default-step2";

interface IProps {
    index: number;
    item: OrderWarehouseModelExtend;
    context?: any;
}

export const ItemProductInOrderBillStep2 = observer(({ index, item, context }: IProps) => {
    const [t, i18n, ready] = useTranslation('warehouse', { keyPrefix: 'create_warehouse' });
    const { data } = useCreateImportWarehousesContext()

    return (
        <div onClick={() => window.eventEmiter.emit('hide_menu')} className={classNames('w-full flex flex-col', { 'mt-1': index == 0 && data.step == INVENTORY_IMPORT_STATUS.STATUS_FINISHED })}>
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
                    <ItemProductOfPurchaseOrderDefaultStep2 key={i} parent={item} item={obj} />
                )}
            </div>
        </div >
    );
})