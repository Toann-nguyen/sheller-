import classNames from "classnames"
import { currencyFormat, currencyFormatToInt } from "core-common"
import { usePlanningReceiptBillDetailContext } from "core-modules"
import { observer } from "mobx-react"
import moment from "moment"
import { useRef, useState } from "react"
import { Collapse } from "react-collapse"
import { useTranslation } from "react-i18next"
import { BankAccountItem } from "src/modules/accountant/components/income-planning/bank-account"
import { onChangeToNumber } from "web-common"
import { DatePickerAnt, IconBase } from "web-components"
import { ModalSelectBankAccount } from "../modal-select-bank-account/modal-select-bank-account"

export const InforNeedReconfirm = observer(() => {
    const [toogleView, setToogleView] = useState(false)
    const [t] = useTranslation('accountant', { keyPrefix: "list" })
    const { data } = usePlanningReceiptBillDetailContext();
    const modalBankRef = useRef<any>(null)
    return (
        <div className='w-full h-full flex flex-col '>
            <div
                onClick={() => setToogleView(!toogleView)}
                className="bg-gray-50 flex flex-row justify-between items-center cursor-pointer hover:bg-blue-50 p-3 text-md font-medium">
                <span>{t("verification_information")}</span>
                {!toogleView ?
                    <IconBase icon='arrowdown' size={16} />
                    :
                    <IconBase icon='arrowup' size={16} />
                }
            </div>
            <div className="h-full">
                <Collapse isOpened={!toogleView}>
                    <div className="flex flex-col min-h-full border-b p-3 text-lmd">
                        <div className="flex flex-col gap-2 ">
                            <div className={classNames("flex flex-row items-center justify-between space-x-2",)}>
                                <span className="flex-none font-medium">{t("amount_received")}:</span>
                                <div className="flex flex-row w-1/2">
                                    <input
                                        className="w-full border-b border-gray-100 focus:outline-none text-right bg-transparent placeholder-gray-500"
                                        value={currencyFormat(Number(data.billDetail?.real_bill_amount)) || ""}
                                        onChange={(e) => data.billDetail!.real_bill_amount = onChangeToNumber(currencyFormatToInt(e.target.value))}
                                        placeholder={t("enter_real_amount") || ""}
                                    />
                                </div>
                            </div>
                            <div className="flex flex-row items-center justify-between space-x-2">
                                <span className="flex-none font-medium">{t("pay_date")}:</span>
                                <div className="w-1/2">
                                    <DatePickerAnt
                                        format="DD/MM/YYYY"
                                        inputClassName="text-right placeholder-gray-500 bg-transparent"
                                        value={data.billDetail!.collected_date ? moment(data.billDetail?.collected_date, "YYYY-MM-DD HH:mm:ss") : undefined}
                                        onChange={(values) => data.billDetail!.collected_date = values}
                                        clearIcon={false}
                                        className="p-0"
                                    />
                                </div>
                            </div>
                            <div className="flex flex-row items-center justify-between space-x-2">
                                <span className="flex-none">{t("collector")}:</span>
                                <div className="w-1/2 text-right">
                                    {data.billDetail?.collecter.fullname}
                                </div>
                            </div>
                            <div className="flex flex-col space-y-2 ">
                                <div className="flex flex-row space-x-2 items-center">
                                    <span className=" font-medium">{t("payment_method")}:</span>
                                    <button
                                        onClick={() => modalBankRef.current.open()}
                                        className="font-medium text-blue-300">
                                        {data.billDetail?.money_account_id ? t("change") : t("select")}
                                    </button>
                                </div>
                                {data.billDetail?.money_account_id && <BankAccountItem
                                    paymentMethodId={data.billDetail?.payment_method_id}
                                    moneyAccountId={data.billDetail?.money_account_id}
                                />}
                            </div>
                        </div>
                    </div>
                </Collapse>
            </div>
            <ModalSelectBankAccount
                onSelect={({ account, payement }) => {
                    data.billDetail!.money_account_id = account.id
                    data.billDetail!.payment_method_id = payement.id
                    // data.billDetail!.payment_method = payement
                }}
                ref={modalBankRef} />
        </div>
    )
})
