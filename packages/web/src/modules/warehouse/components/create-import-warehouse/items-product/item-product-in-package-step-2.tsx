import { PackageWarehouseModelExtend } from "core-server";
import { observer } from "mobx-react";
import { useTranslation } from "react-i18next";
import { ItemProductDefaultStep2 } from "./items-default/item-product-default-step2";

interface IProps {
    index: number;
    item: PackageWarehouseModelExtend;
    context?: any;
}

export const ItemProductInPackageStep2 = observer(({ index, item, context }: IProps) => {
    const [t, i18n, ready] = useTranslation('warehouse', { keyPrefix: 'create_warehouse' });

    console.log(item, "item")
    console.log(item.products, "item.products")

    return (
        <div className={'w-full flex flex-col'} >
            <div className="flex flex-row items-center border-b px-3 h-12 flex-none bg-gray-50">
                <div className="flex flex-1 flex-col py-2 ">
                    <span className="text-gray-700 font-medium">{item.package_code}</span>
                    <span className="text-gray-700 text-xs">{t("order")}: #{item.order_info?.code}</span>
                </div>
                <span className="text-gray-700 font-medium text-lmd flex-1">{t("transport_code")}: {item.transport_code}</span>
                <div className="flex flex-[2] flex-col">
                    <span className="text-gray-700 text-lmd">{t("receiver")}: {item.shipping_address?.name} - {item.shipping_address?.phone_number}</span>
                    <span className="text-gray-700 text-lmd">{t("address")}: {item.shipping_address?.address}, {item.shipping_address?.ward}, {item.shipping_address?.district}, {item.shipping_address?.province}</span>
                </div>
            </div>
            <div className="flex flex-col space-y-1">
                {item.products?.map((obj, i) =>
                    <ItemProductDefaultStep2 key={obj.product_id} index={i} item={obj} />
                )}
            </div>
        </div >
    );
})
