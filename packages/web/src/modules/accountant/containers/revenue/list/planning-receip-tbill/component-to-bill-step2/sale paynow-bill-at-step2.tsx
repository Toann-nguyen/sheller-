import classNames from "classnames";
import { currencyFormat } from "core-common";
import { useCreateReceiptBillsContext } from "core-modules";
import { observer } from "mobx-react";
import moment from "moment";
import { useRef } from "react";
import { useTranslation } from "react-i18next";
import { BankAccountItem } from "src/modules/accountant/components/income-planning/bank-account";
import { firstLetterUppercase } from "web-common";
import { DatePickerAnt, InputEditing } from "web-components";
import { ModalSelectBankAccount } from "../modal-select-bank-account/modal-select-bank-account";
interface IProps {
}
export const SalePaynowBillStep2 = observer(({ }: IProps) => {
    const [t] = useTranslation('accountant', { keyPrefix: "list" })
    const { data } = useCreateReceiptBillsContext()
    const modalBankRef = useRef<any>(null)

    return <div className="w-full h-full flex flex-col text-gray-900 overflow-y-auto gap-3">
        <div className="h-10 w-full flex-none bg-gray-50 flex flex-row items-center px-3 justify-between">
            <span className=" text-llg font-medium">{t('payoff')}</span>
            <div className="flex flex-row space-x-2 items-center">
                <div className="rounded-[999px] w-5 h-5 flex flex-col items-center justify-center text-sm  px-2 bg-purple-400 text-white">
                    <span>{firstLetterUppercase(data.collection?.collecter.fullname)}</span>
                </div>
                <span className=" text-llg font-medium">{data.collection?.collecter.fullname}</span>
            </div>
        </div>
        <div className="px-3 py-3 flex flex-col space-y-2 text-lmd">
            <div className={classNames(
                "flex flex-row items-center space-x-2",
            )}>
                <span className="flex-none font-medium">{t("amount_received")}:</span>
                <div className="flex flex-row w-full">
                    <span>{currencyFormat(Number(data.collection?.real_bill_amount))}</span>
                </div>
            </div>
            <div className="flex flex-row items-center space-x-2">
                <span className="flex-none font-medium">{t("pay_date")}:</span>
                <div className="flex flex-row w-full">
                    <div className="w-1/2">
                        <DatePickerAnt
                            disabled
                            format="DD/MM/YYYY"
                            inputClassName="text-left placeholder-gray-500 bg-transparent"
                            value={data.collection!.collected_date ? moment(data.collection?.collected_date, "YYYY-MM-DD HH:mm:ss") : undefined}
                            onChange={(values) => data.collection!.collected_date = values}
                            clearIcon={false}
                            className="p-0"
                        />
                    </div>
                </div>
            </div>
            <div className="flex flex-row items-center space-x-2">
                <span className="flex-none">{t("payer")}:</span>
                <InputEditing
                    disabled
                    placeholder={t("enter_payer") || ""}
                    onChange={(value) => { data.collection.payerInformation.name = value! }}
                    value={data.collection.payerInformation?.name}
                />
            </div>
            <div className="flex flex-row items-center space-x-2">
                <span className="flex-none">{t("address_specific")}:</span>
                <InputEditing
                    disabled
                    placeholder={t("enter_address_specific") || ""}
                    onChange={(e) => { data.collection!.payerInformation!.address!.address = e! }}
                    value={data.collection!.payerInformation?.address?.address}
                />
            </div>
            <div className="flex flex-row space-x-2 items-center">
                <span className="flex-none">{t("address")}:</span>
                <span>{`${data.collection!.payerInformation!.address?.province} - ${data.collection!.payerInformation!.address?.district} - ${data.collection!.payerInformation!.address?.ward}`}</span>
            </div>
        </div>
        <div className="px-3 flex flex-col space-y-2 text-lmd">
            <div className="flex flex-row space-x-2 items-center">
                <span className="text-lmd font-medium">{t("payment_method")}:</span>
                <button
                    onClick={() => modalBankRef.current.open()}
                    className="font-medium text-blue-300">
                    {data.collection?.money_account_id ? t("change") : t("select")}
                </button>
            </div>
            {data.collection?.money_account_id && <BankAccountItem
                paymentMethodId={data.collection?.payment_method_id}
                moneyAccountId={data.collection?.money_account_id}
            />}
            {data?.collection?.errorSelectPaymentMethod && <span className="text-red-500 text-md">{t(data?.collection?.errorSelectPaymentMethod)}</span>}
        </div>

        <ModalSelectBankAccount
            onSelect={({ account, payement }) => {
                data.collection!.money_account_id = account.id
                data.collection!.payment_method_id = payement.id
                data.collection!.payment_method = payement
                data.collection!.money_account_select = account
            }}
            ref={modalBankRef} />
    </div>
})