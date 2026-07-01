import classNames from "classnames";
import { currencyFormat, currencyFormatToInt } from "core-common";
import { REFFERENCE_RECEIPT_TYPE } from "core-model";
import { usePlanningReceiptBillDetailContext } from "core-modules";
import { observer } from "mobx-react";
import moment from "moment";
import { useRef } from "react";
import { useTranslation } from "react-i18next";
import { BankAccountItem } from "src/modules/accountant/components/income-planning/bank-account";
import { firstLetterUppercase, onChangeToNumber } from "web-common";
import { DatePickerAnt, InputEditing } from "web-components";
import { SelectCityDistrictWard } from "web-container";
import { ModalSelectBankAccount } from "../modal-select-bank-account/modal-select-bank-account";
import { DetailContract } from "./detail-contract";
import { DetailOrder } from "./detail-order";
import { DetailOther } from "./detail-other";
interface IProps {

}
export const SalePaynowBill = observer(({ }: IProps) => {
    const [t] = useTranslation('accountant', { keyPrefix: "list" })
    const [tCreate] = useTranslation('accountant', { keyPrefix: "receipt_bill" })
    const { data } = usePlanningReceiptBillDetailContext();
    const modalBankRef = useRef<any>(null)

    return <div className="w-full h-full flex flex-col text-gray-900 overflow-y-auto pb-3 gap-3">
        <div className="h-10 w-full flex-none bg-gray-50 flex flex-row items-center px-3 justify-between">
            <span className=" text-llg font-medium">{t('payoff')}</span>
            <div className="flex flex-row space-x-2 items-center">
                <div className="rounded-[999px] w-5 h-5 flex flex-col items-center justify-center text-sm  px-2 bg-purple-400 text-white">
                    <span>{firstLetterUppercase(data.billDetail?.collecter.fullname)}</span>
                </div>
                <span className=" text-llg font-medium">{data.billDetail?.collecter.fullname}</span>
            </div>
        </div>
        {data.billDetail?.income_type == REFFERENCE_RECEIPT_TYPE.CONTRACT &&
            <DetailContract />
        }
        {data.billDetail?.income_type == REFFERENCE_RECEIPT_TYPE.ORDER &&
            <DetailOrder />
        }
        {data.billDetail?.income_type == REFFERENCE_RECEIPT_TYPE.OTHER &&
            <DetailOther />
        }
        <div className="px-3 flex flex-col space-y-2 text-lmd">
            <div className={classNames(
                "flex flex-row items-center space-x-2",
                {
                    "bg-red-50": Number(data.billDetail?.real_bill_amount) > Number(data.billDetail?.amount)
                }
            )}>
                <span className="flex-none font-medium">{t("amount_received")}:</span>
                <div className="flex flex-row w-full">
                    <input
                        disabled={true}
                        className="w-1/2 border-b border-gray-100 focus:outline-none text-left bg-transparent placeholder-gray-500"
                        value={currencyFormat(Number(data.billDetail?.real_bill_amount)) || ""}
                        onChange={(e) => data.billDetail!.real_bill_amount = onChangeToNumber(currencyFormatToInt(e.target.value))}
                        placeholder={t("enter_real_amount") || ""}
                    />
                </div>
            </div>
            {data.billDetail?.errorMoneyCollect && <span className="text-lmd text-red-500">{t(data.billDetail.errorMoneyCollect)}</span>}
            {Number(data.billDetail?.real_bill_amount) > Number(data.billDetail?.amount) && <span className="text-lmd text-red-500">{t("over_inplan")}</span>}
            <div className="flex flex-row items-center space-x-2">
                <span className="flex-none font-medium">{t("pay_date")}:</span>
                <div className="flex flex-row w-full">
                    <div className="w-1/2">
                        <DatePickerAnt
                            format="DD/MM/YYYY"
                            inputClassName="text-left placeholder-gray-500 bg-transparent"
                            value={data.billDetail?.collected_date ? moment(data.billDetail?.collected_date, "YYYY-MM-DD HH:mm:ss") : undefined}
                            onChange={(values) => data.billDetail!.collected_date = values}
                            clearIcon={false}
                            className="p-0"
                        />
                    </div>
                </div>
            </div>
            <div className="flex flex-row items-center space-x-2">
                <span className="flex-none">{t("payer")}:</span>
                <InputEditing
                    placeholder={t("enter_payer") || ""}
                    onChange={(value) => { data.billDetail!.payerInformation!.name = value || "" }}
                    value={data.billDetail?.payerInformation?.name}
                />
            </div>
            {data.billDetail?.errorPayername && <span className="text-lmd text-red-500">{t(data.billDetail.errorPayername)}</span>}
            <div className="flex flex-row items-center space-x-2">
                <span className="flex-none">{t("address_specific")}:</span>
                <InputEditing
                    placeholder={t("enter_address_specific") || ""}
                    onChange={(e) => { data.billDetail!.payerInformation!.address!.address = e }}
                    value={data.billDetail?.payerInformation?.address?.address}
                />
            </div>
            {data.billDetail?.errorSelectSpecialAddress && <span className="text-lmd text-red-500">{t(data.billDetail.errorSelectSpecialAddress)}</span>}
            <div className="flex flex-row space-x-2 items-center">
                <span className="flex-none">{t("address")}:</span>
                <SelectCityDistrictWard
                    placeholder={t("enter_address")!}
                    onSelect={(province, district, ward) => {
                        data.billDetail!.payerInformation!.address!.district = district.name
                        data.billDetail!.payerInformation!.address!.province = province.name
                        data.billDetail!.payerInformation!.address!.ward = ward.name
                        data.billDetail!.payerInformation!.address!.district_gso_id = district.gso_id
                        data.billDetail!.payerInformation!.address!.province_gso_id = province.gso_id
                        data.billDetail!.payerInformation!.address!.ward_gso_id = ward.gso_id
                    }}
                    provinceProps={data.billDetail?.payerInformation?.address?.province}
                    districtProps={data.billDetail?.payerInformation?.address?.district}
                    wardProps={data.billDetail?.payerInformation?.address?.ward}
                    displayValue={data.billDetail?.payerInformation?.address?.province ? `${data.billDetail?.payerInformation?.address?.province} - ${data.billDetail?.payerInformation?.address?.district} - ${data.billDetail?.payerInformation?.address?.ward}` : undefined}
                />
            </div>
            {data.billDetail?.errrorSelectAddress && <span className="text-lmd text-red-500">{t(data.billDetail.errrorSelectAddress)}</span>}
            <div className="flex flex-col space-y-1">
                <span>{t("reason_for_payment")}:</span>
                <textarea
                    placeholder={t("enter_reason") || ""}
                    onChange={(e) => { data.billDetail!.payerInformation!.reason_for_payment = e.target.value }}
                    value={data.billDetail?.payerInformation?.reason_for_payment}
                    rows={5}
                    className="outline-none border border-gray-100 w-full p-2"
                />
            </div>
            {data.billDetail?.errorSelectReason && <span className="text-lmd text-red-500">{t(data.billDetail.errorSelectReason)}</span>}
        </div>
        <div className="px-3 flex flex-col space-y-2 text-lmd">
            <div className="flex flex-row space-x-2 items-center">
                <span className="text-lmd font-medium">{t("payment_method")}:</span>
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
            {data.billDetail?.errorSelectPaymentMethod && <span className="text-lmd text-red-500">{t(data.billDetail.errorSelectPaymentMethod)}</span>}
        </div>
        <ModalSelectBankAccount
            onSelect={({ account, payement }) => {
                data.billDetail!.money_account_id = account.id
                data.billDetail!.payment_method_id = payement.id
                data.billDetail!.money_account_select = account
                data.billDetail!.payment_method = payement
            }}
            ref={modalBankRef} />
    </div>
})