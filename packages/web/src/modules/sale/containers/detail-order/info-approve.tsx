import { useDetailOrderContext } from "core-modules";
import { useCoreStores } from "core-store";
import { observer } from "mobx-react";
import { useTranslation } from "react-i18next";
import { SideAdminApprove } from "./side-admin-approve";
import { SideUserApprove } from "./side-use-approve";

export const InfoApprove = observer(() => {
    const [t, i18n, ready] = useTranslation("sale-order-detail");
    const { sessionStore } = useCoreStores();
    const { data } = useDetailOrderContext();
    return (
        <>
            {
                Boolean(data?.order?.approval_configs?.order_need_approval) &&
                sessionStore.profile?.approval_permissions?.order &&
                sessionStore.profile?.approval_permissions?.order?.has_approval_permission == 1 &&
                <div className=" mb-3  rounded-sm border w-full">
                    <SideAdminApprove />
                </div>
            }
            {
                Boolean(data?.order?.approval_configs?.order_need_approval) &&
                !sessionStore.profile?.approval_permissions?.order &&
                <div className=" mb-3  rounded-sm border w-full">
                    <SideUserApprove />
                </div>
            }
        </>

    )
})
