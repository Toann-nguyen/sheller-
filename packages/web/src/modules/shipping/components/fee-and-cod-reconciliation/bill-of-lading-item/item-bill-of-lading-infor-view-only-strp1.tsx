import { CURRENCY_MONEY } from "core-assets";
import { useCreateControllingBillsContext } from "core-modules";
import { BillOfLadingForControlModel, OrderNeedToBeChecked } from "core-server";
import { observer } from "mobx-react";
import { useTranslation } from "react-i18next";
import { Colors } from "web-assets";
import { IconBase } from "web-components";

interface Iprops {
    item: BillOfLadingForControlModel
    order?: OrderNeedToBeChecked
}

export const ItemBillOfLadingViewOnlyStep1 = observer(({ item, order }: Iprops) => {
    const [t, i18n, ready] = useTranslation('shipping', { keyPrefix: "fee_and_code_reconciliation" })
    const { data } = useCreateControllingBillsContext()

    return (
        <div className="w-full flex flex-row border-b px-3 py-2">
            <div className="flex flex-col space-y-1 flex-1">
                <span className="text-lxs text-gray-500">{t("bill_of_lading")}</span>
                <span className="text-lmd text-gray-900">{item.transport_code}</span>
            </div>
            <div className="flex flex-col space-y-1 flex-1">
                <span className="text-lxs text-gray-500">{t("package_code")}</span>
                <span className="text-lmd text-gray-900">{item.package_code}</span>
            </div>
            <div className="flex flex-col space-y-1 flex-1">
                <div className="flex flex-row space-x-2 items-center">
                    <IconBase size={12} icon="profile-outline" color={Colors.gray[700]} />
                    <span className="text-lxs font-medium">{item.shipping_address?.name} - {item.shipping_address?.phone_number}</span>
                </div>
                <div className="flex flex-row space-x-2 items-center">
                    <IconBase size={12} icon="building-outline" color={Colors.gray[700]} />
                    <span className="text-lxs">{item.shipping_address?.address}</span>
                </div>
                <span className="text-lxs">{item.shipping_address?.ward}, {item.shipping_address?.district}, {item.shipping_address?.province}</span>
            </div>
            <div className="flex flex-col space-y-1 flex-[2]">
                <span className="text-lxs text-gray-500">{t("shipvendor_forControll_info")}</span>
                <div className="flex flex-col space-y-1">
                    <div className="flex flex-row items-center space-x-2">
                        <span className="flex-none text-lxs text-gray-500">{t("status")}: </span>
                        <div className={"w-2/3"}>
                            <span className="font-medium text-lxs">{item.delivery_status}</span>
                        </div>
                    </div>
                    <div className="flex flex-row items-center space-x-2">
                        <span className="flex-none text-lxs text-gray-500">{t("shipping")}: </span>
                        <div className={"w-2/3"}>
                            <span className="font-medium text-lxs">{item.shipping_address_from}</span>
                        </div>
                    </div>
                    <div className="flex flex-row items-center space-x-2">
                        <span className="flex-none text-lxs text-gray-500">{t("receive")}: </span>
                        <div className={"w-2/3"}>
                            <span className="font-medium text-lxs">{item.shipping_address_to}</span>
                        </div>
                    </div>
                    <div className="flex flex-row items-center space-x-2">
                        <span className="flex-none text-lxs text-gray-500">{t("specifications")}: </span>
                        <div className={"w-2/3"}>
                            <span className="font-medium text-lxs">{item.ship_vendor_specification_name}</span>
                        </div>
                    </div>
                    <div className="flex flex-row items-center space-x-2">
                        <span className="flex-none text-lxs text-gray-500">{t("weight")} (g):</span>
                        <div className={"w-2/3"}>
                            <span className="font-medium text-lxs">{item.ship_vendor_weight}</span>
                        </div>
                    </div>
                    <div className="flex flex-row  items-center space-x-2">
                        <span className="flex-none text-lxs text-gray-500">{t("shipping_fee")} {(CURRENCY_MONEY.VND)}: </span>
                        <div className={"w-2/3"}>
                            <span className="font-medium text-lxs">{item.ship_vendor_fee}</span>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    )
})