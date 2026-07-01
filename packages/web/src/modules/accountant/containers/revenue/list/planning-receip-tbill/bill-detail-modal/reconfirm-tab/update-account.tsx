import { usePlanningReceiptBillDetailContext } from "core-modules"
import { observer } from "mobx-react"
import { useRef } from "react"
import { useTranslation } from "react-i18next"
import { BankAccountItem } from "src/modules/accountant/components/income-planning/bank-account"
import { ModalSelectBankAccount } from "../../modal-select-bank-account/modal-select-bank-account"

export const UpdateAccount = observer(() => {
    const [t] = useTranslation('accountant', { keyPrefix: "list" })
    const { data, onReconciliation, onUpdateTempBill, onReconfirmAgain } = usePlanningReceiptBillDetailContext();
    const modalBankRef = useRef<any>(null)
    return (
        <div className="flex flex-col py-2 text-lmd gap-2">
            <div className="flex flex-col space-y-2">
                <span>{t("old_receiving_account")}:</span>
                <BankAccountItem
                    moneyAccountId={Number(data?.billDetail?.income_sheet_tmp?.money_account?.id)}
                    paymentMethodId={Number(data?.billDetail?.income_sheet_tmp?.payment_method?.id)}
                />
            </div>
            <div className="flex flex-col space-y-2">
                <div className="flex flex-row space-x-2 items-center">
                    <span className="">{t("update_receiving_account")}:</span>
                </div>
                <BankAccountItem
                    paymentMethodId={data.billDetail?.payment_method_id}
                    moneyAccountId={data.billDetail?.money_account_id}
                />
                <div>
                    <button
                        onClick={() => modalBankRef.current.open()}
                        className="font-medium text-blue-300">
                        {data.billDetail?.money_account_id ? t("change") : t("select")}
                    </button>
                </div>
                {data.billDetail?.errorSelectPaymentMethod && <span className="text-red-500">{t(data.billDetail?.errorSelectPaymentMethod)}</span>}
                <ModalSelectBankAccount
                    onSelect={({ account, payement }) => {
                        data.billDetail!.money_account_id = account.id
                        data.billDetail!.payment_method_id = payement.id
                    }}
                    ref={modalBankRef} />
            </div>
        </div>
    )
})
