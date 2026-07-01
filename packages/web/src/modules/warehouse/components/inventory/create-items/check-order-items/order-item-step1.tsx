import classNames from "classnames";
import { useCreateInventorysContext } from "core-modules";
import { InventoryOrderModel } from "core-server";
import { observer } from "mobx-react";
import moment from "moment";
import { useTranslation } from "react-i18next";
import { Colors } from "web-assets";
import { IconBase } from "web-components";
import { ProductOfOrderStep1 } from "./product-of-order-step1";

interface Iprop {
    item: InventoryOrderModel
    index: any
}

export const OrderItemCheckStep1 = observer(({ item, index }: Iprop) => {
    const [t, i18n, ready] = useTranslation('inventory', { keyPrefix: 'create_inventory' });
    const { data } = useCreateInventorysContext()
    const onDelete = () => {
        data.orders = data.orders.filter(el => el.id != item.id)
    }

    return (
        <div className={classNames('w-full', { "mt-1": index == 0 })}>
            <div className="w-full px-3 py-2 flex flex-row items-center justify-between border-b-[1px] bg-gray-50">
                <div className="flex flex-col justify-center space-y-1">
                    <span className="text-lmd font-medium text-black line-clamp-1">#{item?.code}</span>
                    <span className="text-lxs text-gray-700">{t("date_create")}: {moment(item?.created_at).format("HH:MM DD/MM/YY")}</span>
                </div>
                <button onClick={(e) => {
                    onDelete();
                }} className="">
                    <IconBase icon="delete-outline" size={16} color={Colors.gray[500]} />
                </button>
            </div>
            {item?.products?.map((product, index) => (
                <ProductOfOrderStep1 key={index} item={product} index={index} />
            ))}
        </div >
    )
})