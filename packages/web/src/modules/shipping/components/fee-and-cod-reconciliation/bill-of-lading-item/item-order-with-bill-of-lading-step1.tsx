import classNames from "classnames"
import { currencyFormat } from "core-common"
import { useCreateControllingBillsContext } from "core-modules"
import { OrderNeedToBeChecked, SHIPPING_FEE_PAY_TYPE } from "core-server"
import { observer } from "mobx-react"
import moment from "moment"
import { useTranslation } from "react-i18next"
import { Colors } from "web-assets"
import { IconBase } from "web-components"
import { ItemBillOfladingInforStep1 } from "./item-bill-of-lading-infor-strp1"

interface Iprops {
    item: OrderNeedToBeChecked
    index: number
}

export const ItemOrderWithBillOfLadingStep1 = observer(({ item, index }: Iprops) => {
    const [t, i18n, ready] = useTranslation('shipping', { keyPrefix: "fee_and_code_reconciliation" })
    const { data } = useCreateControllingBillsContext()

    return (
        <div className={classNames("w-full", { "mt-1": index == 0 })}>
            <div className="bg-gray-50 w-full flex flex-row py-2 px-3 border-b border-gray-100">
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
                    <span className="text-lmd text-gray-900">{currencyFormat(item.value_total)}</span>
                </div>
                <div className="flex flex-col flex-1">
                    <span className="text-lxs text-gray-500">{t("shipping_fee")}</span>
                    {item.shipping_fee_for_buyer && <span className="text-lmd text-gray-900">{item.shipping_fee_for_buyer}</span>}
                    {item.shipping_fee_for_seller && <span className="text-lmd text-gray-900">{item.shipping_fee_for_seller}</span>}
                    {item.shipping_fee_in_separate_bill && <span className="text-lmd text-gray-900">{item.shipping_fee_in_separate_bill}</span>}
                    {SHIPPING_FEE_PAY_TYPE.BUYER == item.shipping_fee_pay_type && <span className="text-lmd text-gray-700">{t("buyer_pay")}</span>}
                    {SHIPPING_FEE_PAY_TYPE.SELLER == item.shipping_fee_pay_type && <span className="text-lmd text-gray-700">{t("seller_pay")}</span>}
                    {SHIPPING_FEE_PAY_TYPE.BOTH == item.shipping_fee_pay_type && <span className="text-lmd text-gray-700">{t("botth_pay")}</span>}
                </div>
                <div className="flex flex-col flex-1">
                    <span className="text-lxs text-gray-500">{t("money_collection_from_customer")}</span>
                    <span className="text-lmd text-gray-900">{currencyFormat(item.total_income_amount)}</span>
                </div>
                {/* <div className="flex flex-col flex-1">
                    <span className="text-lxs text-gray-500">{t("Payment_method")}</span>
                    <span className="text-lmd text-gray-900">{item.payment_method}</span>
                    <span className="text-lxs text-gray-500">{item.payment_status_title}</span>
                </div> */}
            </div>
            <div className="w-full">
                {item.bill_of_lading?.map((obj, index) =>
                    <ItemBillOfladingInforStep1 key={index} item={obj} order={item} />
                )}
            </div>
        </div>
    )
})