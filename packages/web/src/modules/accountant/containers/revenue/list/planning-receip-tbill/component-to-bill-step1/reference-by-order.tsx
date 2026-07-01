import { useCreateReceiptBillsContext } from "core-modules"
import { ORDER_PAYMENT_STATUS_GROUPS } from "core-server"
import { observer } from "mobx-react"
import { useTranslation } from "react-i18next"
import { PaymentInforRefByOrder } from "src/modules/accountant/containers/revenue/list/planning-receip-tbill/component-to-bill-step1/subject-detail/payment-infor-ref-by-order"
import { IconBase } from "web-components"
import { DropdownSelectOrder } from "web-container"
import { PayerInformation } from "../common/payer-information"

export const ReferenceByOrder = observer(() => {
    const [t, i18n, ready] = useTranslation("accountant", { keyPrefix: "receipt_bill" });
    const { data, onSelectRefenecSubject } = useCreateReceiptBillsContext()

    return (
        <div className="flex flex-col space-y-4 w-full">
            {!data.orderSelect?.id && <div className="flex flex-row space-x-2 items-center">
                <span className="text-md flex-none">{t("order")}:</span>
                <div className="w-full flex flex-row">
                    <div className="w-full">
                        <DropdownSelectOrder
                            value={data.orderSelect}
                            filter={{ is_payment_done: ORDER_PAYMENT_STATUS_GROUPS.NOT_DONE }}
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
                    <PayerInformation item={data.payerInformation} />
                </>
            }
        </div>
    )
})
