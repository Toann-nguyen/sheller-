import { CURRENCY_MONEY } from 'core-assets'
import { currencyFormat } from 'core-common'
import { usePlanningReceiptBillDetailContext } from 'core-modules'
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
    const { data } = usePlanningReceiptBillDetailContext();

    return (
        <div className='flex flex-col py-2.5 px-4 w-full'>
            <div className="w-full flex-col space-y-1">
                <div
                    onClick={() => { }}
                    className=" text-llg font-medium text-start">
                    #{data.billDetail?.contract?.contract_number} - {data.billDetail?.contract?.contract_customer_serialized_data?.company_name} {data.billDetail?.contract?.invoice_vats?.vat_address?.tax_code ? "(MST" + " " + data.billDetail?.contract?.invoice_vats?.vat_address?.tax_code + ")" : ""}
                </div>
                <div className="">
                    {data.billDetail?.contract?.contract_customer_serialized_data?.address && <div className=" space-x-1 flex flex-row items-center">
                        <IconBase icon="location-outline" size={16} />
                        <span>{t("address")}:  {data.billDetail?.contract?.contract_customer_serialized_data?.address}</span>
                    </div>}
                    <div className=" flex flex-row w-full ">
                        <div className=" w-1/2 ">
                            <div className=" space-x-1 flex flex-row items-center">
                                <IconBase icon="product-outline" size={16} />
                                <span>{t("effect")}: {t("from")} {moment(data.billDetail?.contract?.start_date).format("DD/MM/YYYY")} {t("to")} {moment(data.billDetail?.contract?.end_date).format("DD/MM/YYYY")}</span>
                            </div>
                            {data.billDetail?.contract?.contract_template && <div className=" space-x-1 flex flex-row items-center">
                                <IconBase icon="contract-outline" size={16} />
                                <span>{data.billDetail?.contract?.contract_template.name}</span>
                            </div>}
                            <div className=" space-x-1 flex flex-row items-center">
                                <IconBase icon="pricing-outline" size={16} />
                                <span>{t("value")}: {currencyFormat(data.billDetail?.contract?.contract_value)} {CURRENCY_MONEY.VND} </span>
                            </div>
                        </div>
                        {data.billDetail?.contract?.contract_customer_serialized_data && <div className=" w-1/3 flex-col flex">
                            <span className="text-gray-500">{t("represented")}:</span>
                            <span className=" font-medium">{data.billDetail?.contract?.contract_customer_serialized_data?.customer_name}<span className=" font-normal"> {data.billDetail?.contract?.contract_customer_serialized_data?.position ? "(" + data.billDetail?.contract?.contract_customer_serialized_data?.position + ")" : null} </span></span>
                            <span>{t("phone")}: {data.billDetail?.contract?.contract_customer_serialized_data?.phone_number}</span>
                        </div>}
                        {false && <div className=" pt-1.5  w-1/3 flex-col flex">
                            <span className=" text-lxs text-gray-500">{t("clue")}:</span>
                            <span className=" font-medium">Trần Văn Nghĩa  <span className=" font-normal"> (TP mua sắm) </span></span>
                            <span>{t("phone")}: 0987654322</span>
                        </div>}
                    </div>
                </div>
            </div>
        </div>
    )
})
