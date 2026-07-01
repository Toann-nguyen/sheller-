import { useContractDetailsContext } from "core-modules"
import { observer } from "mobx-react"
import { useRef } from "react"
import { useTranslation } from "react-i18next"

export const ProposePaymentDetail = observer(() => {
    const data = useContractDetailsContext()
    const inpputRef = useRef<any>()
    const [t, i18n, ready] = useTranslation('contracts');

    return (
        <>
            {Boolean(data?.payment_requests?.is_payment) && <div className="w-full flex flex-col p-3 space-y-3">
                <div className="flex flex-row font-medium space-x-2">
                    <span className="">{t("befoce_cycle")}:</span>
                    <div className="w-10">
                        <input
                            disabled
                            value={data.payment_requests?.paymet_cycle_befor}
                            className="outline-none w-full border-b focus: focus:border-blue-300 border-gray-100 text-right"
                        />
                    </div>
                    <span>{t("day_unit")}</span>
                </div>
                {data.payment_requests?.payment_document_required.length && data.payment_requests?.payment_document_required.length > 0 && <div className="flex flex-col space-y-2">
                    <span className="font-medium">{t("requried_document")}:</span>
                    {data.payment_requests?.payment_document_required && data.payment_requests?.payment_document_required.map((item, index) =>
                        <ul className="list-inside list-disc text-lmd" key={index}>
                            <li>{item}</li>
                        </ul>
                    )}
                </div>}
            </div>}
        </>
    )
})