import { usePlanningReceiptBillDetailContext } from "core-modules";
import { observer } from "mobx-react";
import { useTranslation } from "react-i18next";
import { ContractDetail } from "./contract-detail";
import { OrderDetail } from "./order-detail";

export const ShowDetailSubject = observer(() => {
    const [t] = useTranslation('accountant', { keyPrefix: "list" })
    const { data } = usePlanningReceiptBillDetailContext();

    return (
        <div className="flex flex-col h-full  gap-4">
            {data.billDetail?.order?.id &&
                <OrderDetail />
            }
            {
                data.billDetail?.contract?.id &&
                <ContractDetail />
            }
        </div>
    )
})