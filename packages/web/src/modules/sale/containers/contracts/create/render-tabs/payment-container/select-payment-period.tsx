import { CURRENCY_MONEY } from "core-assets";
import { currencyFormat, currencyFormatToInt } from "core-common";
import { useCreateContractssContext } from "core-modules";
import { PaymentPeriodDetail } from "core-server";
import { observer } from "mobx-react";
import moment from "moment";
import { useTranslation } from "react-i18next";
import { ButtonIcon, DatePickerAnt } from "web-components";

export const SelectPaymentPeriod = observer(() => {
    const { data } = useCreateContractssContext()
    const [t,] = useTranslation("contracts");

    return (
        <div className="flex flex-col">
            <div className="flex flex-row items-center font-medium">
                <span>{t("amount_deposit")}: </span>
                <div className="flex flex-row items-center">
                    <ButtonIcon
                        onClick={() => data.payment_period_lists.pop()}
                        size="small"
                        icon="minassquare-outline"
                    />
                    <span>{data.payment_period_lists.length}</span>
                    <ButtonIcon
                        onClick={() => data.payment_period_lists.push(new PaymentPeriodDetail())}
                        size="small"
                        icon="plussquare-outline"
                    />
                </div>
            </div>
            {data.payment_period_lists.map((period, index) =>
                <div className="flex flex-row items-center space-x-1" key={index}>
                    <span className="flex-none">{t("period")} {index + 1}:</span>
                    <DatePickerAnt
                        format="DD/MM/YYYY"
                        placeholder={t("enter_date")!}
                        minimumDate={moment().add('day', 1)}
                        value={period.date ? moment(period.date) : undefined}
                        onChange={(date) => {
                            period.date = date!
                        }}
                    />
                    <input
                        value={currencyFormat((period.payment_total))}
                        className="outline-none w-[100px] font-medium border-b focus: focus:border-blue-300 border-gray-100 text-right"
                        onChange={(e) => {
                            period.payment_total = isNaN(currencyFormatToInt(e.target.value) as any) ? "0" : e.target.value
                        }}
                    />
                    <span>{CURRENCY_MONEY.VND}</span>
                </div>
            )}
        </div>
    )
})