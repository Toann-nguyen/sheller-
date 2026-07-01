import { useCreateReceiptBillsContext } from "core-modules"
import { PayeerInformation } from "core-server"
import { observer } from "mobx-react"
import { PayerInformation } from "../common/payer-information"

export const ReferenceByOther = observer(() => {
    const { data, onSelectRefenecSubject } = useCreateReceiptBillsContext()
    return (
        <div className="flex flex-col w-full">
            <PayerInformation
                isClosable={true}
                onClose={() => {
                    data.referenceSubjectTypeToBIll = undefined
                    data.payerInformation = new PayeerInformation()
                }}
                item={data.payerInformation} />
        </div>
    )
})