import classNames from "classnames";
import { ExportWarehouseModelExtend, ProductImportExtends } from "core-server";
import { observer } from "mobx-react";
import moment from "moment";
import { useTranslation } from "react-i18next";
import { Toast } from "web-components";
import { DropDownProductRefund } from "./dropdown-product-refund";
import { ItemProductDefaultStep1 } from "./items-default/item-product-default-step1";

interface IProps {
    index: number;
    item: ExportWarehouseModelExtend;
    context?: any;
}

export const ItemRefExportBillAtRollbackStep1 = observer(({ index, item, context }: IProps) => {
    const [t, i18n, ready] = useTranslation('warehouse', { keyPrefix: 'create_warehouse' });

    const onSelectRefundProduct = (value: ProductImportExtends) => {
        if (item.products.find(x => x.id == value.id)) {
            return Toast(t("product_already_exist"), "warning");
        }
        return item.products = [...item.products, value]
    }

    return (
        <div className={classNames('w-full flex flex-col', { 'mt-1': index == 0 })}>
            <div className="flex flex-row justify-between items-center border-b px-3 h-12 flex-none bg-gray-50">
                <div className="flex-none flex flex-col py-2 ">
                    <span className="font-medium">{item.code}</span>
                    <span className="text-gray-700 text-xs">{t("created_at_order")}: {moment(item.created_at).format('HH:mm DD/MM/YYYY')}</span>
                </div>
                <div className="flex flex-row items-center">
                    <span className="font-medium text-lmd">{t("refund")}: {item?.products?.length}/</span>
                    <DropDownProductRefund
                        label={t("product")}
                        data={item.rollback_item_refund}
                        onSelect={(value) => {
                            onSelectRefundProduct(value)
                        }}
                    />
                </div>
            </div>
            <div className="flex flex-col space-y-1">
                {item.products?.map((obj, i) =>
                    <ItemProductDefaultStep1
                        key={i}
                        index={i}
                        context={context}
                        item={obj}
                        parent={item} />
                )}
            </div>
        </div >
    );
})
