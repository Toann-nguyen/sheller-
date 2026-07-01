import { CURRENCY_MONEY } from 'core-assets'
import { currencyFormat } from 'core-common'
import { useCreatePlanningExpenditureBillsContext } from 'core-modules'
import { observer } from 'mobx-react'
import moment from "moment"
import { useRef } from 'react'
import { useTranslation } from 'react-i18next'
import { IconBase } from "web-components"


interface Iprops {
}

export const ContractDetail = observer(({ }: Iprops) => {
    const modalPagingRef = useRef<any>(null)
    const [t, i18n, ready] = useTranslation("contracts")
    const [tExpensư] = useTranslation("accountant", { keyPrefix: "expenditure_bill" });
    const { data } = useCreatePlanningExpenditureBillsContext()

    return (
        <div className='flex flex-col py-2.5 px-3 w-full h-[180px]'>
            {!data.contractSelect?.id &&
                <div className='flex flex-col h-full items-center justify-center'>
                    <span>{tExpensư("contract_emty_plan")}</span>
                </div>
            }
            {data.contractSelect?.id &&
                <div className="w-full flex-col space-y-2">
                    <div
                        onClick={() => { }}
                        className=" text-llg font-medium text-start">
                        #{data.contractSelect?.contract_number} - {data.contractSelect?.contract_customer_serialized_data?.object_name} {data.contractSelect?.invoice_vats?.vat_address?.tax_code ? "(MST" + " " + data.contractSelect?.invoice_vats?.vat_address?.tax_code + ")" : ""}
                    </div>
                    <div className="">
                        {data.contractSelect?.contract_customer_serialized_data?.address && <div className=" space-x-1 flex flex-row items-center">
                            <IconBase icon="location-outline" size={16} />
                            <span>{t("address")}:  {data.contractSelect?.contract_customer_serialized_data?.address}</span>
                        </div>}
                        <div className=" flex flex-row w-full ">
                            <div className=" w-1/2 ">
                                <div className=" space-x-1 flex flex-row items-center">
                                    <IconBase icon="product-outline" size={16} />
                                    <span>{t("effect")}: {t("from")} {moment(data.contractSelect?.start_date).format("DD/MM/YYYY")} {t("to")} {moment(data.contractSelect?.end_date).format("DD/MM/YYYY")}</span>
                                </div>
                                {data.contractSelect?.contract_template && <div className=" space-x-1 flex flex-row items-center">
                                    <IconBase icon="contract-outline" size={16} />
                                    <span>{data.contractSelect?.contract_template.name}</span>
                                </div>}
                                <div className=" space-x-1 flex flex-row items-center">
                                    <IconBase icon="pricing-outline" size={16} />
                                    <span>{t("value")}: {currencyFormat(data.contractSelect?.contract_value)} {CURRENCY_MONEY.VND} </span>
                                </div>
                            </div>
                            {data.contractSelect?.contract_customer_serialized_data && <div className=" pt-1.5  w-1/3 space-y-1.5 flex-col flex">
                                <span className=" text-lxs text-gray-500">{t("represented")}:</span>
                                <span className=" font-medium">{data.contractSelect?.contract_customer_serialized_data?.object_name}<span className=" font-normal"> {data.contractSelect?.contract_customer_serialized_data?.position ? "(" + data.contractSelect?.contract_customer_serialized_data?.position + ")" : null} </span></span>
                                <span>{t("phone")}: {data.contractSelect?.contract_customer_serialized_data?.phone_number}</span>
                            </div>}
                            {false && <div className=" pt-1.5  w-1/3 space-y-1.5 flex-col flex">
                                <span className=" text-lxs text-gray-500">{t("clue")}:</span>
                                <span className=" font-medium">Trần Văn Nghĩa  <span className=" font-normal"> (TP mua sắm) </span></span>
                                <span>{t("phone")}: 0987654322</span>
                            </div>}
                        </div>
                    </div>
                </div>
            }
        </div>
    )
})
