import { useDetailOrderContext } from "core-modules";
import { SALE_APPROVAL_STATE } from "core-server";
import { useCoreStores } from "core-store";
import { observer } from "mobx-react";
import { useTranslation } from "react-i18next";
import { hideLoading, showLoading } from "web-common";
import { Toast } from "web-components";

export const SideUserApprove = observer(() => {
    const [t, i18n, ready] = useTranslation("sale-order-detail");
    const { data, onCancleApprove, onRequestApprove } = useDetailOrderContext();
    const { sessionStore } = useCoreStores();

    const onSendRequest = async () => {
        showLoading()
        let res = await onRequestApprove();
        if (res.Status) {
            Toast(res.Message, "success");
        } else {
            Toast(res.Message, "error");
        }
        hideLoading()
    }
    const onSendCancel = async () => {
        showLoading()
        let res = await onCancleApprove();
        if (res.Status) {
            Toast(res.Message, "success");
        } else {
            Toast(res.Message, "error");
        }
        hideLoading()
    }

    return (
        <div className=" w-full">
            <div className=" space-y-2  flex flex-col items-center p-4">
                <span className=" font-medium">
                    {data?.sale_approval_state == SALE_APPROVAL_STATE.SALE_APPROVAL_STATE_WAIT_APPROVAL && <>{t("wait_approve")}... </>}
                    {data?.sale_approval_state == SALE_APPROVAL_STATE.SALE_APPROVAL_STATE_CANCELED && t("not_approve")}
                    {data?.sale_approval_state == SALE_APPROVAL_STATE.SALE_APPROVAL_STATE_NEW && t("not_approve")}
                    {data?.sale_approval_state == SALE_APPROVAL_STATE.SALE_APPROVAL_STATE_APPROVED && t("approved")}
                    {data?.sale_approval_state == SALE_APPROVAL_STATE.SALE_APPROVAL_STATE_REJECTED && t("rejected")}
                </span>
                <button className="  text-blue-400 text-end self-end" >
                    {data?.sale_approval_state == SALE_APPROVAL_STATE.SALE_APPROVAL_STATE_NEW &&
                        <button onClick={() => { onSendRequest() }}> {t("send_request")} </button>}
                    {data?.sale_approval_state == SALE_APPROVAL_STATE.SALE_APPROVAL_STATE_WAIT_APPROVAL &&
                        <button onClick={() => { onSendCancel() }}> {t("cancle_request")}</button>}
                    {data?.sale_approval_state == SALE_APPROVAL_STATE.SALE_APPROVAL_STATE_CANCELED ||
                        data?.sale_approval_state == SALE_APPROVAL_STATE.SALE_APPROVAL_STATE_REJECTED ?
                        <button onClick={() => { onSendRequest() }}> {t("send_back_request")} </button> : null}
                </button>
            </div>
        </div>
    )
})
