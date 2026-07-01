import { observer } from "mobx-react";
import { useTranslation } from "react-i18next";
import { HandleReceiptBillPlayGround } from "./handle-receipt-bill-zone";
import { HeaderReceiptBillToobar } from "./header";
import { PreviewReceiptBilllScreen } from "./preview-receipt-bill-screen";

export const CreateReceiptBill = observer(() => {
    const [t, i18n, ready] = useTranslation("accountant", { keyPrefix: "receipt_bill" });

    return (
        <div className="flex flex-col w-full min-h-full" >
            <HeaderReceiptBillToobar />
            <div className="flex flex-row w-full h-[600px] border-b border-gray-100">
                <PreviewReceiptBilllScreen />
                <HandleReceiptBillPlayGround />
            </div>
        </div>
    )
})
