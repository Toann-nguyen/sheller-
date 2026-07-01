import { usePlanningReceiptBillDetailContext } from "core-modules";
import { useCoreStores } from "core-store";
import { observer } from "mobx-react";
import moment from "moment";
import { useMemo, useState } from "react";
import { useTranslation } from "react-i18next";
import { PrintPreviewReceipt } from "web-container";

export const PreviewBill = observer(() => {
    const [t] = useTranslation('accountant', { keyPrefix: "list" })
    const { data, loading } = usePlanningReceiptBillDetailContext();
    const [isOpen, setOpen] = useState<boolean>(false);
    const { sessionStore } = useCoreStores()

    let dataBill = useMemo(() => {
        let newbill: any = {
            header: {
                code: data.billDetail?.code,
                amount: data.billDetail?.real_bill_amount ? (data.billDetail.real_bill_amount) : "",
                created_at: data.billDetail?.created_at ? moment((data.billDetail?.created_at)) : moment(),
            },
            order: data.billDetail?.order,
            contract: data.billDetail?.contract,
            amount: data.billDetail?.real_bill_amount ? Number(data.billDetail.real_bill_amount) : "",
            created_at: data.billDetail?.created_at ? data.billDetail?.created_at : moment(),
            reason: data.billDetail?.payerInformation?.reason_for_payment ? data.billDetail?.payerInformation?.reason_for_payment : undefined,
            payer_name: data.billDetail?.payerInformation.name,
            payer_address: data.billDetail?.payerInformation.address?.address,
            province: data.billDetail?.payerInformation.address?.province,
            district: data.billDetail?.payerInformation.address?.district,
            ward: data.billDetail?.payerInformation.address?.ward,

            created_by: {
                id: data.billDetail?.primary_collecter.id ? data.billDetail?.primary_collecter?.id : sessionStore.profile?.id,
                text: data.billDetail?.primary_collecter.fullname ? data.billDetail?.primary_collecter?.fullname : sessionStore.profile?.fullname,
            },
            money_account: {
                id: data.billDetail?.money_account_select ? data.billDetail.money_account_select.id : undefined,
                number: data.billDetail?.money_account_select ? data.billDetail.money_account_select.number : undefined,
                bank_name: data.billDetail?.money_account_select ? data.billDetail.money_account_select.bank_name : undefined,
                owner: data.billDetail?.money_account_select ? data.billDetail.money_account_select.owner : undefined
            },
            payment_method: data.billDetail?.payment_method ? data.billDetail?.payment_method : undefined,

        }
        return newbill
    }, [JSON.stringify(data.billDetail)])


    return (
        <div className='w-full flex flex-row justify-center py-4 px-14 bg-gray-50'>
            <div className=' w-full h-full'>
                <PrintPreviewReceipt
                    dataBill={dataBill}
                    type="preview"
                    pageSize='A4'
                />
            </div>
        </div>
    )
})
