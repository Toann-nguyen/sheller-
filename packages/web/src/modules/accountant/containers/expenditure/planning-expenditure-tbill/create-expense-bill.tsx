import { observer } from "mobx-react";
import { useTranslation } from "react-i18next";
import { HandleExpenseBillPlayGround } from "./handle-expense-bill-zone";
import { HeaderExpenseBillToobar } from "./header";
import { PreviewExpenseBilllScreen } from "./preview-expense-bill-screen";

export const CreateExpenseBill = observer(() => {
    const [t, i18n, ready] = useTranslation("accountant", { keyPrefix: "receipt_bill" });

    return (
        <div className="flex flex-col w-full min-h-full" >
            <HeaderExpenseBillToobar />
            <div className="flex flex-row w-full h-[600px] border-b border-gray-100">
                <PreviewExpenseBilllScreen />
                <HandleExpenseBillPlayGround />
            </div>
        </div>
    )
})
