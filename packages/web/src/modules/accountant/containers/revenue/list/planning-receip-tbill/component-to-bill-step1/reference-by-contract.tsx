import { useCreateReceiptBillsContext } from "core-modules"
import { observer } from "mobx-react"
import { useTranslation } from "react-i18next"
import { PaymentInforRefByContract } from "src/modules/accountant/containers/revenue/list/planning-receip-tbill/component-to-bill-step1/subject-detail/payment-infor-ref-by-contract"
import { IconBase } from "web-components"
import { DropdownSelectContract } from "web-container"
import { PayerInformation } from "../common/payer-information"

export const ReferenceByContract = observer(() => {
    const [t, i18n, ready] = useTranslation("accountant", { keyPrefix: "receipt_bill" });
    const { data, onSelectRefenecSubject } = useCreateReceiptBillsContext()
    return (
        <div className="flex flex-col space-y-4 w-full">
            {!data.contractSelect?.id && <div className="flex flex-row space-x-2 items-center">
                <span className="text-md flex-none">{t("contract")}:</span>
                <div className="w-full flex flex-row justify-between">
                    <div className="w-full">
                        <DropdownSelectContract
                            isFirstSearch={true}
                            value={data.contractSelect}
                            onSelect={(value) => { onSelectRefenecSubject(value) }}
                        />
                    </div>
                    <button onClick={() => { data.referenceSubjectTypeToBIll = undefined }}>
                        <IconBase icon="close-outline" size={16} />
                    </button>
                </div>
            </div>}
            {data.contractSelect?.id &&
                <>
                    <PaymentInforRefByContract />
                    <PayerInformation item={data.payerInformation} />
                </>
            }
        </div>
    )
})
