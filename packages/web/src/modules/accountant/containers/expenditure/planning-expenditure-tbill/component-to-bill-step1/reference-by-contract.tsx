import { useCreateExpenditureBillsContext } from "core-modules"
import { observer } from "mobx-react"
import { useTranslation } from "react-i18next"
import { IconBase } from "web-components"
import { DropdownSelectContract } from "web-container"
import { PaymentInforRefByContract } from "./subject-detail/payment-infor-ref-by-contract"

export const ReferenceByContract = observer(() => {
    const [t, i18n, ready] = useTranslation("accountant", { keyPrefix: "expenditure_bill" });
    const { data, onSelectRefenecSubject } = useCreateExpenditureBillsContext()
    return (
        <div className="flex flex-col space-y-4 w-full">
            {!data.contractSelect?.id && <div className="flex flex-row space-x-2 items-center">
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
                </>
            }
        </div>
    )
})
