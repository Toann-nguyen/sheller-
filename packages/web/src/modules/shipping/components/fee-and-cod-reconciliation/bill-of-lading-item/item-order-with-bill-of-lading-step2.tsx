import classNames from "classnames"
import { OrderNeedToBeChecked, SHIPPING_FEE_PAY_TYPE } from "core-server"
import { observer } from "mobx-react"
import moment from "moment"
import { useTranslation } from "react-i18next"
import { Colors } from "web-assets"
import { IconBase } from "web-components"
import { ItemBillOfladingInforStep2 } from "./item-bill-of-lading-infor-strp2"

interface Iprops {
    item: OrderNeedToBeChecked
    index: number
}

export const ItemOrderWithBillOfLadingStep2 = observer(({ item, index }: Iprops) => {
    const [t, i18n, ready] = useTranslation('shipping', { keyPrefix: "fee_and_code_reconciliation" })

    return (
        <div className="w-full">
            <div className={classNames("bg-gray-50 w-full flex flex-row py-2 px-3 border-b border-gray-100", {
                "border-t": index == 0
            })}>
                <div className="flex flex-col space-y-1 flex-[2]">
                    <div className="flex flex-row space-x-2 items-center">
                        <span className="text-md font-medium">#{item.code}</span>
                        <IconBase icon="infor-outline" size={16} color={Colors.blue[400]} />
                    </div>
                    <div className="flex flex-row space-x-2 items-center">
                        <span className="text-lxs text-black">{t("created_at")}:</span>
                        <span className="text-lxs text-gray-700">{moment(item.created_at).format("hh:mm DD?MM?YY")}</span>
                    </div>
                </div>
                <div className="flex flex-col flex-1">
                    <span className="text-lxs text-gray-500">{t("total_order_Value")}</span>
                    <span className="text-lmd text-gray-900">{item.value_total}</span>
                </div>
                <div className="flex flex-col flex-1">
                    <span className="text-lxs text-gray-500">{t("shipping_fee")}</span>
                    <span className="text-lmd text-gray-900">{20.000}</span>
                    {SHIPPING_FEE_PAY_TYPE.BUYER == item.shipping_fee_pay_type && <span className="text-lmd text-gray-700">{t("buyer_pay")}</span>}
                    {SHIPPING_FEE_PAY_TYPE.SELLER == item.shipping_fee_pay_type && <span className="text-lmd text-gray-700">{t("seller_pay")}</span>}
                    {SHIPPING_FEE_PAY_TYPE.BOTH == item.shipping_fee_pay_type && <span className="text-lmd text-gray-700">{t("botth_pay")}</span>}
                </div>
                <div className="flex flex-col flex-1">
                    <span className="text-lxs text-gray-500">{t("money_collection_from_customer")}</span>
                    <span className="text-lmd text-gray-900">{"2.020.000"}</span>
                </div>
                <div className="flex flex-col flex-1">
                    <span className="text-lxs text-gray-500">{t("Payment_method")}</span>
                    <span className="text-lmd text-gray-900">{item.payment_method}</span>
                    <span className="text-lxs text-gray-500">{item.payment_status_title}</span>
                </div>
            </div>
            <div className="w-full">
                {item.bill_of_lading?.map((item, index) =>
                    <ItemBillOfladingInforStep2 key={index} item={item} />
                )}
            </div>
        </div>
    )
})