import { ExpensePrintTemplateModal } from "core-model"
import { useCreateExpenditureBillsContext } from "core-modules"
import { useCoreStores } from "core-store"
import { observer } from "mobx-react"
import { useMemo } from "react"
import { PrintPreviewExpenseBill } from "web-container"

export const PreviewExpenseBilllScreen = observer(() => {
    const { data } = useCreateExpenditureBillsContext()
    const { sessionStore } = useCoreStores()

    let dataBill = useMemo(() => {
        let newbill: ExpensePrintTemplateModal = {
            header: {
                code: "",
                amount: data.expect_bill_amount,
                created_at: data.payment_date
            },
            code: "",
            amount: data.expect_bill_amount,
            created_at: data.payment_date,
            order: {
                code: data.orderSelect?.code ? data.orderSelect?.code : undefined,
            },
            contract: {
                contract_number: data.contractSelect?.contract_number,
            },
            receiver_name: data.receiverInformation?.receiver_name,
            descriptions: data.receiverInformation?.reason_for_payment,
            receiver_address: data.receiverInformation?.address?.address,
            province: data.receiverInformation?.address?.province,
            district: data.receiverInformation?.address?.district,
            ward: data.receiverInformation?.address?.ward,
            created_by: {
                id: sessionStore.profile?.id,
                fullname: sessionStore.profile?.fullname,
            },
            money_account: data.money_account_select ? data.money_account_select : undefined,
            payment_method: data.payment_method ? data.payment_method : undefined,
        }
        return newbill
    }, [JSON.stringify(data)])

    return (
        <div className="w-4/6 h-full flex flex-col py-4 px-2 bg-gray-50">
            <div className='w-full h-full overflow-y-auto flex flex-row justify-center py-4 px-14'>
                <div className='w-full h-full scale-[80%] -translate-y-[10%]'>
                    <PrintPreviewExpenseBill
                        type="preview"
                        dataBill={dataBill}
                        pageSize='A4'
                    />
                </div>
            </div>
        </div>
    )
})
