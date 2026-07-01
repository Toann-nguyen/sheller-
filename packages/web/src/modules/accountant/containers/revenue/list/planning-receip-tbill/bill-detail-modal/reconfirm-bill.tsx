import { observer } from "mobx-react";
import { useTranslation } from "react-i18next";
import { AccountantReqReconfirm } from "./accountant-req-reconfirm";
import { InforNeedReconfirm } from "./infor-need-reconfirm";
interface IProps {
}
export const ReconfirmBill = observer(({ }: IProps) => {
    const [t] = useTranslation('accountant', { keyPrefix: "list" })

    return (
        <div className="w-full h-full overflow-y-auto flex flex-col text-gray-900">
            <AccountantReqReconfirm />
            <div className=" h-full flex flex-col">
                <InforNeedReconfirm />
            </div>
        </div>
    )
})