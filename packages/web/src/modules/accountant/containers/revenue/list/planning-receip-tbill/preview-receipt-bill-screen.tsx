import { ReceiptPrintTemplateModal } from "core-model"
import { useCreateReceiptBillsContext } from "core-modules"
import { useCoreStores } from "core-store"
import { observer } from "mobx-react"
import { useMemo } from "react"
import { PrintPreviewReceipt } from "web-container"

export const PreviewReceiptBilllScreen = observer(() => {
    const { data } = useCreateReceiptBillsContext()
    const { sessionStore } = useCoreStores()

    let dataBill = useMemo(() => {
        let newbill: ReceiptPrintTemplateModal = {
            header: {
                code: data.collection?.code ? data.collection.code : "",
                amount: data.collection.real_bill_amount ? (data.collection.real_bill_amount) : (data.expect_bill_amount),
                created_at: data.collection.collected_date,
            },
            code: data.collection?.code ? data.collection.code : "",
            amount: data.collection.real_bill_amount ? (data.collection.real_bill_amount) : (data.expect_bill_amount),
            created_at: data.collection.collected_date,
            order: {
                code: data.collection?.order?.code ? data.collection?.order?.code : data.orderSelect?.code,
            },
            contract: {
                contract_number: data.collection?.contract?.contract_number ? data.collection?.contract?.contract_number : undefined,
            },

            payer_name: data.collection?.payerInformation?.name ? data.collection?.payerInformation?.name : data.payerInformation?.name,
            reason: data.collection?.payerInformation?.reason_for_payment ? data.collection?.payerInformation?.reason_for_payment : data.payerInformation?.reason_for_payment,
            payer_address: data.collection?.payerInformation?.address?.address ? data.collection?.payerInformation?.address?.address : data.payerInformation?.address?.address,
            province: data.collection?.payerInformation?.address?.province ? data.collection?.payerInformation?.address?.province : data.payerInformation?.address?.province,
            district: data.collection?.payerInformation?.address?.district ? data.collection?.payerInformation?.address?.district : data.payerInformation?.address?.district,
            ward: data.collection?.payerInformation?.address?.ward ? data.collection?.payerInformation?.address?.ward : data.payerInformation?.address?.ward,

            created_by: {
                id: sessionStore.profile?.id,
                fullname: sessionStore.profile?.fullname,
            },
            money_account: data.collection?.money_account_select ? data.collection.money_account_select : undefined,
            payment_method: data.collection?.payment_method ? data.collection?.payment_method : undefined,
        }
        return newbill
    }, [JSON.stringify(data)])

    return (
        <div className="w-4/6 h-full flex flex-col py-4 px-2 bg-gray-50">
            <div className='w-full h-full overflow-y-auto flex flex-row justify-center py-4 px-14'>
                <div className='w-full h-full scale-[80%] -translate-y-[10%]'>
                    <PrintPreviewReceipt
                        type="preview"
                        dataBill={dataBill}
                        pageSize='A4'
                    />
                </div>
            </div>
        </div>
    )
})
