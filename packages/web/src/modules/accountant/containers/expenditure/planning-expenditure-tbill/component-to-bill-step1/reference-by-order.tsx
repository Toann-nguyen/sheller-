import { useCreateExpenditureBillsContext } from "core-modules"
import { observer } from "mobx-react"
import { useTranslation } from "react-i18next"
import { IconBase } from "web-components"
import { DropdownSelectOrder } from "web-container"
import { PaymentInforRefByOrder } from "./subject-detail/payment-infor-ref-by-order"

export const ReferenceByOrder = observer(() => {
    const [t, i18n, ready] = useTranslation("accountant", { keyPrefix: "expenditure_bill" });
    const { data, onSelectRefenecSubject } = useCreateExpenditureBillsContext()

    return (
        <div className="flex flex-col space-y-4 w-full">
            {!data.orderSelect?.id && <div className="flex flex-row space-x-2 items-center">
                <div className="w-full flex flex-row">
                    <div className="w-full">
                        <DropdownSelectOrder
                            value={data.orderSelect}
                            isFirstSearch={true}
                            onSelect={(value) => { onSelectRefenecSubject(value) }}
                        />
                    </div>
                    <button onClick={() => { data.referenceSubjectTypeToBIll = undefined }}>
                        <IconBase icon="close-outline" size={16} />
                    </button>
                </div>
            </div>}
            {data.orderSelect?.id &&
                <>
                    <PaymentInforRefByOrder />
                </>
            }
        </div>
    )
})
