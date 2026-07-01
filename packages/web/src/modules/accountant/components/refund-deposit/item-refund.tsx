import classNames from "classnames";
import { currencyFormatRound } from "core-common";
import { RefunđepositModel } from "core-model";
import { observer } from "mobx-react";
import moment from "moment";
import { useTranslation } from "react-i18next";
interface IProps {
    item: RefunđepositModel
}

export const ItemRefund = observer(({ item }: IProps) => {
    const [t, i18n, ready] = useTranslation('accountant', { keyPrefix: "refund_deposit" });
    const renderOverdue = () => {
        let numDays = moment(item.refund_at).diff(moment(), 'days')
        if (numDays < 0) {
            return <span className={classNames({ "text-red-300": numDays < 0 })}>{String(numDays).replace('-', "")} {t("days").toLocaleLowerCase()}</span>
        }
        if (numDays >= 0) {
            return <span>{0} {t("days").toLocaleLowerCase()}</span>
        }
        return null;
    }

    return (
        <div className="w-full flex flex-row gap-2 text-lmd font-medium border-b border-gray-100 hover:shadow-md">
            <span className="flex-1 p-3 text-blue-400">#{item.code}</span>
            <span className="flex-1 p-3 ">{renderOverdue()}</span>
            <span className="flex-1 p-3 ">{item.refund_at ? moment(item.refund_at).format("DD/MM/YYYY") : ""}</span>
            <span className="flex-1 p-3 ">{item.buyer_name}</span>
            <span className="flex-1 p-3 ">{currencyFormatRound(item.value_total)}</span>
            <span className="flex-1 p-3 ">{currencyFormatRound(item.amount)}</span>
        </div>
    )
})

