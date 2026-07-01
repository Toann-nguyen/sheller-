import { observer } from "mobx-react";
import { useTranslation } from "react-i18next";
import { AccountantReqFail } from "./accountant-req-fail";
import { InforNeedReconfirm } from "./infor-need-reconfirm";
interface IProps {
}
export const ReconciliationBillFail = observer(({ }: IProps) => {
    const [t] = useTranslation('accountant', { keyPrefix: "list" })

    return (
        <div className="w-full h-full overflow-y-auto flex flex-col text-gray-900">
            <AccountantReqFail />
            <div className=" h-full flex flex-col">
                <InforNeedReconfirm />
            </div>
        </div>
    )
})