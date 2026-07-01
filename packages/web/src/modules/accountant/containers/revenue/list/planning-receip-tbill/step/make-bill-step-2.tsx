import { ROLE } from "core-assets";
import { checkPermissionRole } from "core-common";
import { useCoreStores } from "core-store";
import { observer } from "mobx-react";
import { useTranslation } from "react-i18next";
import { AccountPaynowBillStep2 } from "../component-to-bill-step2/accountatnt-paynow-bill-at-step2";
import { SalePaynowBillStep2 } from "../component-to-bill-step2/sale paynow-bill-at-step2";

export const MakeBillStep2 = observer(() => {
    const { sessionStore } = useCoreStores()
    const [t, i18n, ready] = useTranslation("accountant", { keyPrefix: "receipt_bill" });
    return (
        <div className="flex flex-row w-full">
            {
                checkPermissionRole(ROLE.ROLE_TYPE_OWS_ACCOUNTANT) &&
                <AccountPaynowBillStep2 />
            }
            {
                !checkPermissionRole(ROLE.ROLE_TYPE_OWS_ACCOUNTANT) &&
                <SalePaynowBillStep2 />
            }
        </div>
    )
})
