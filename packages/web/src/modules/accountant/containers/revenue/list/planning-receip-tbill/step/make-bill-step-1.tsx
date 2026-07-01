import { currencyFormat, currencyFormatToInt } from "core-common"
import { REFFERENCE_RECEIPT_TYPE } from "core-model"
import { useCreateReceiptBillsContext } from "core-modules"
import { observer } from "mobx-react"
import moment from "moment"
import { useTranslation } from "react-i18next"
import { onChangeToNumber } from "web-common"
import { DatePickerAnt } from "web-components"
import { SettingPreview } from "../common/setting-preview"
import { ReferenceByContract } from "../component-to-bill-step1/reference-by-contract"
import { ReferenceByOrder } from "../component-to-bill-step1/reference-by-order"
import { ReferenceByOther } from "../component-to-bill-step1/reference-by-other"

export const MakeBillStep1 = observer(() => {
    const [t, i18n, ready] = useTranslation("accountant", { keyPrefix: "receipt_bill" });
    const { data } = useCreateReceiptBillsContext()

    return (
        <div className="flex flex-col w-full">
            <div className='w-full '>
                <SettingPreview />
                <div className="p-3 flex flex-col space-y-2 w-full">
                    <span className="text-llg font-medium">
                        {t("information")}
                    </span>
                    <div className="flex flex-col space-y-1 w-full">
                        <div className="flex flex-row space-x-2 items-center">
                            <span className="text-md flex-none">{t("monney_count")}:</span>
                            <div className="w-full flex flex-row">
                                <input
                                    placeholder={t("enter_real_amount") || ""}
                                    className="w-1/2 border-b border-gray-100 outline-none"
                                    value={currencyFormat((data.expect_bill_amount))}
                                    onChange={(e) => data.expect_bill_amount = onChangeToNumber(currencyFormatToInt(e.target.value))}
                                />
                            </div>
                        </div>
                        {data.errorInputAmout && <span className="text-red-500 text-md">{t(data.errorInputAmout)}</span>}
                        <div className="flex flex-row space-x-2 items-center">
                            <span className="text-md flex-none">{t("collection_at")}:</span>
                            <div className="flex flex-row w-full">
                                <div className="w-1/2 border-b border-gray-100">
                                    <DatePickerAnt
                                        format='DD/MM/YYYY'
                                        value={data.payement_due_date ? moment(data.payement_due_date, "YYYY-MM-DD HH:mm:ss") : undefined}
                                        onChange={(e) => { data.payement_due_date = e }}
                                        clearIcon={true}
                                        placeholder={t("select_time") || ""}
                                        minimumDate={moment().startOf('date')}
                                        inputClassName="placeholder-gray-400 border-none"
                                        className="p-0"
                                    />
                                </div>
                            </div>
                        </div>
                        {data.errorPayementDueDate && <span className="text-red-500 text-md">{t(data.errorPayementDueDate)}</span>}
                    </div>
                    {data.referenceSubjectTypeToBIll == REFFERENCE_RECEIPT_TYPE.ORDER &&
                        <div className="flex flex-row">
                            <ReferenceByOrder />
                        </div>}
                    {data.referenceSubjectTypeToBIll == REFFERENCE_RECEIPT_TYPE.CONTRACT &&
                        <div className="flex flex-row">
                            <ReferenceByContract />
                        </div>}
                    {data.referenceSubjectTypeToBIll == REFFERENCE_RECEIPT_TYPE.OTHER &&
                        <div className="flex flex-row">
                            <ReferenceByOther />
                        </div>}
                    {!data.referenceSubjectTypeToBIll &&
                        <div className="flex flex-row gap-3 text-blue-400 text-xs px-4 py-2 flex-wrap">
                            <li className="cursor-pointer" onClick={() => { data.referenceSubjectTypeToBIll = REFFERENCE_RECEIPT_TYPE.ORDER }}>{t("order")}</li>
                            <li className="cursor-pointer" onClick={() => { data.referenceSubjectTypeToBIll = REFFERENCE_RECEIPT_TYPE.CONTRACT }}>{t("contract")}</li>
                            <li className="cursor-pointer" onClick={() => { data.referenceSubjectTypeToBIll = REFFERENCE_RECEIPT_TYPE.OTHER }}>{t("other")}</li>
                        </div>}
                    {data.errorSelectRef && <span className="text-red-500 text-md">{t(data.errorSelectRef)}</span>}
                </div>
            </div>
        </div>
    )
})
