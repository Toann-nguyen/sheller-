import { ApproveRoleProvider } from "core-modules"
import { observer } from "mobx-react"
import { useTranslation } from "react-i18next"
import { ApproveInContract } from "../containers/approve-role/approve-in-contract"
import { ApproveInOrder } from "../containers/approve-role/approve-in-order"
import { ApproveInQuote } from "../containers/approve-role/approve-in-quote"

export const ApproveRoleScreen = observer(() => {
    return (
        <ApproveRoleProvider>
            <ContentApproveRole />
        </ApproveRoleProvider>
    )
})


const ContentApproveRole = observer(() => {
    const [t, i18n, ready] = useTranslation('general-setting', { keyPrefix: "approve_role" });

    return (
        <div className=" w-full h-full overflow-y-auto pb-10 ">
            <div className=" px-3 py-[14px] text-llg font-medium">{t("approve_role")}</div>
            <div className=" w-full space-y-3">
                <ApproveInQuote />
                <ApproveInContract />
                <ApproveInOrder />
            </div>
        </div>
    )
})