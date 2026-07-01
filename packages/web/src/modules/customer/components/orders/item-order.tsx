import { CURRENCY_MONEY } from "core-assets";
import { currencyFormat } from "core-common";
import { IOrder } from "core-server";
import moment from "moment";
import { useTranslation } from "react-i18next";
import { IconBase } from "web-components";

interface IProps {
    item: IOrder;
}

export const ItemOrder = ({ item }: IProps) => {
    const [t] = useTranslation("order", { keyPrefix: "item_order" })

    return <button className="px-3 py-2 border-b w-full flex flex-col hover:bg-gray-50"
        onClick={() => window.open("/customer/order/" + item.id, '_blank')}
    >
        <div className="flex flex-row justify-between w-full">
            <div className="flex flex-col items-start">
                <span className="font-medium text-blue-600">{item.code} {item.status === 'NEW' ?
                    <span className="italic text-xs font-normal">({t("new")})</span>
                    :
                    <span className="text-red-400 text-xs italic font-normal">({t("cancel")})</span>
                }</span>
                <div className="flex flex-row items-center text-gray-700 space-x-1">
                    <IconBase icon="clock-outline" size={12} color={"currentColor"} />
                    <span className="text-xs ">{moment(item.created_at).format('HH:mm DD/MM/YYYY')}</span>
                </div>
                <div className="flex flex-row items-center text-blue-400 space-x-1">
                    <IconBase icon="bill-outline" size={12} color={"currentColor"} />
                    <span className="text-xs underline">{t('bill')}</span>
                </div>
            </div>
            <div className="flex flex-col items-end">
                <span className="font-medium text-xs text-gray-700">{t("total_amount")}: {currencyFormat(item.value_total)} {CURRENCY_MONEY.VND}</span>
                <span className="text-xs text-gray-500">{t("payoff")}: {currencyFormat(item.total_bill_done_amount)} {CURRENCY_MONEY.VND}</span>
                <span className="text-xs text-gray-500">{item.value_total! - item.total_bill_done_amount! > 0 ? t("payoff") : t("amount_due")}: {currencyFormat(item.value_total! - item.total_bill_done_amount!)} {CURRENCY_MONEY.VND}</span>
            </div>
        </div>
    </button>
}