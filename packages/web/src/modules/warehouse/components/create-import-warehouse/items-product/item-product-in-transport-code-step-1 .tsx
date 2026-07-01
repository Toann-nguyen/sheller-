import classNames from "classnames";
import { WarehouseImportProductsContextType } from "core-modules";
import { PackageWarehouseModelExtend } from "core-server";
import { observer } from "mobx-react";
import { useContext } from "react";
import { useTranslation } from "react-i18next";
import { Toast } from "web-components";
import { DropDownProductRefund } from "./dropdown-product-refund";
import { ItemProductDefaultStep1 } from "./items-default/item-product-default-step1";

interface IProps {
    index: number;
    item: PackageWarehouseModelExtend;
    context?: any;
}

export const ItemProductInTransportCodeStep1 = observer(({ index, item, context }: IProps) => {
    const [t, i18n, ready] = useTranslation('warehouse', { keyPrefix: 'create_warehouse' });
    const { onDeleteItem } = useContext(context) as WarehouseImportProductsContextType;

    const onSelectRefundProduct = (value) => {
        if (item.products.find(x => x.id == value.id)) {
            return Toast(t("product_already_exist"), "warning");
        }
        return item.products = [...item.products, value]
    }

    return (
        <div className={classNames('w-full flex flex-col', { 'mt-1': index == 0 })}>
            <div className="flex flex-row items-center border-b px-3 min-h-12 flex-none bg-gray-50">
                <div className="flex flex-1 flex-col py-2 ">
                    <span className="text-gray-700 font-medium">{item.transport_code}</span>
                    <span className="text-gray-700 text-xs">{t("order")}: #{item.order_info?.code}</span>
                </div>
                <span className="text-gray-700 font-medium text-lmd flex-1">{t("package")}: {item.package_code}</span>
                <div className="flex flex-[2] flex-col">
                    <span className="text-gray-700 text-lmd">{t("receiver")}: {item.shipping_address?.name} - {item.shipping_address?.phone_number}</span>
                    <span className="text-gray-700 text-lmd">{t("address")}: {item.shipping_address?.address}, {item.shipping_address?.ward}, {item.shipping_address?.district}, {item.shipping_address?.province}</span>
                </div>
                <div className="flex-1 flex flex-row justify-end">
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
            <div className="flex flex-col">
                {item.products?.map((obj, i) =>
                    <ItemProductDefaultStep1 index={i} key={i} context={context} item={obj} parent={item} />
                )}
            </div>
        </div >
    );
})
