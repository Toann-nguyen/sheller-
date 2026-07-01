import { currencyFormat } from "core-common"
import { useContractDetailsContext } from "core-modules"
import { observer } from "mobx-react"
import moment from "moment"
import { useTranslation } from "react-i18next"

export const VatViewDetail = observer(() => {
    const data = useContractDetailsContext()
    const [t, i18n, ready] = useTranslation('contracts');

    return (
        <div className="w-full flex flex-col space-y-3 p-3">
            {data.invoice_vats?.vat_address?.address && <div className="flex flex-row bg-gray-50 p-3">
                <div
                    className="w-full flex flex-col">
                    <span className="font-medium">{data.invoice_vats?.vat_address.phone_number} - {data.invoice_vats?.vat_address.business_name}</span>
                    <span>{data.invoice_vats?.vat_address.address}, {data.invoice_vats?.vat_address.ward}, {data.invoice_vats?.vat_address.district}, {data.invoice_vats?.vat_address.province}</span>
                </div>
            </div>}
            {data.invoice_vats?.multiple_outs?.at_specific_times && <div className="flex flex-col space-y-1">
                <span className="text-md font-medium text-black">{t("exprot_at_specifict")}:</span>
                <div className="flex flex-col">
                    {data.invoice_vats?.multiple_outs?.at_specific_times.map((item, index) => (
                        <div key={index} className=" list-disc list-inside flex flex-row space-x-2">
                            <li>{t("time_count")}: {index + 1} {moment(item.date).format("DD/MM/YYYY")}</li>
                            <span>{t("value")} {currencyFormat(item.price)} {data.currency_code}</span>
                        </div>
                    ))}
                </div>
            </div>}
        </div>
    )
})
