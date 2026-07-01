import classNames from "classnames";
import { useCreateInventorysContext } from "core-modules";
import { InventoryOrderModel, InventoryTransitBillModel } from "core-server";
import { observer } from "mobx-react";
import moment from "moment";
import { useTranslation } from "react-i18next";
import { Colors } from "web-assets";
import { IconBase } from "web-components";
import { ProductOfOrderStep1 } from "../check-order-items/product-of-order-step1";
import { PackageOfTransitionBillStep1 } from "./package-of-transition-bill-step1";

interface Iprop {
    item: InventoryOrderModel | InventoryTransitBillModel
    index: number
}

export const TransitionItemStep1 = observer(({ item, index }: Iprop) => {
    const [t, i18n, ready] = useTranslation('inventory', { keyPrefix: 'create_inventory' });
    const { data } = useCreateInventorysContext()
    const onDelete = () => {
        data.transit_bill = data.transit_bill.filter(el => el.id != item.id)
    }

    return (
        <div className={classNames('w-full', { "mt-1": index == 0 })}>
            <div className="w-full px-3 py-2 flex flex-row items-center justify-between border-b-[1px] bg-gray-50">
                <div className="flex flex-col justify-center space-y-1">
                    <span className="text-lmd font-medium text-black line-clamp-1">{item?.code}</span>
                    <span className="text-lxs text-gray-700">{t("date_create")}: {moment(item?.created_at).format("HH:MM DD/MM/YY")}</span>
                </div>
                <button onClick={(e) => {
                    onDelete();
                }} className="">
                    <IconBase icon="delete-outline" size={16} color={Colors.gray[500]} />
                </button>
            </div>
            {item.products && item.products?.length > 0 && item?.products?.map((product, index) => (
                <ProductOfOrderStep1 key={index} item={product} index={index} />
            ))}
            {item.packages && item.packages?.length > 0 && item.packages.map((pack, index) => (
                <PackageOfTransitionBillStep1 key={index} item={pack} index={index} />
            ))}
        </div >
    )
})