import classNames from "classnames";
import { useCreateInventorysContext } from "core-modules";
import { InventoryTransitBillModel } from "core-server";
import { observer } from "mobx-react";
import moment from "moment";
import { useTranslation } from "react-i18next";
import { PackageOfTransitionBillStep3 } from "./package-of-transition-bill-step3";

interface Iprop {
    item: InventoryTransitBillModel
    index?: any
}

export const TransitionPackageItemStep3 = observer(({ item, index }: Iprop) => {
    const [t, i18n, ready] = useTranslation('inventory', { keyPrefix: 'create_inventory' });
    const { data } = useCreateInventorysContext()

    return (
        <div className="w-full">
            <div className={classNames("w-full px-3 py-2 flex flex-row items-center justify-between border-b-[1px] bg-gray-50",
                { "mt-1": index == 0 }
            )}>
                <div className="flex flex-col justify-center space-y-1">
                    <span className="text-lmd font-medium text-black line-clamp-1">{item?.code}</span>
                    <span className="text-lxs text-gray-700">{t("date_create")}: {moment(item?.created_at).format("HH:MM DD/MM/YY")}</span>
                </div>
            </div>
            {item.packages && item.packages?.length > 0 && item.packages.map((pack, index) => (
                <PackageOfTransitionBillStep3 key={index} item={pack} index={index} />
            ))}
        </div >
    )
})

