import { PackageWarehouseModelExtend } from "core-server";
import { observer } from "mobx-react";
import { useTranslation } from "react-i18next";
import { ItemProductDefault } from "./sub-items/product-default";


interface IProps {
    index: number;
    item: PackageWarehouseModelExtend;
    context?: any;
}

export const ItemPackage = observer(({ index, item, context }: IProps) => {
    const [t, i18n, ready] = useTranslation('warehouse', { keyPrefix: 'create_warehouse' });

    return (
        <div className={'w-full flex flex-col'}>
            <div className="flex flex-row items-center border-b px-3 h-12 flex-none bg-gray-50">
                <div className="flex w-4/12 flex-col py-2 ">
                    <span className="font-medium">{item.code}</span>
                    <span className="text-gray-700 text-xs">{t("order")}: #{item.order_id}</span>
                </div>
                <span className="text-gray-700 text-lmd w-4/12">{t("transport_code")}: {item.transport_code}</span>
                <div className="flex w-full flex-col">
                    <span className="text-gray-700 text-lmd">{t("receiver")}: {"Lê Đình Qúy - 0912376496"}</span>
                    <span className="text-gray-700 text-lmd">{t("address")}: {"67A Trương Định, Trương Định Hai Bà Trưng, Hà Nội"}</span>
                </div>
            </div>
            <div className="flex flex-col space-y-1">
                {item.products?.map((obj, i) =>
                    <ItemProductDefault key={obj.product_id} index={i} item={obj} />
                )}
            </div>
        </div >
    );
})
