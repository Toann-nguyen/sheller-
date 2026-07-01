import { APPROVE_PRODUCT_QUOTE_SHEET_TYPE } from "core-model";
import { useCreateProductPriceQuotesContext } from "core-modules";
import { observer } from "mobx-react";
import { useTranslation } from "react-i18next";
import { hideLoading, showLoading } from "web-common";
import { Toast } from "web-components";
import { ReviewQuoteBill } from "../review-quote/review-quote";

export const QuotaionSheeteContentStep2 = observer(() => {
    const { data, onClear, approveProductQuote } = useCreateProductPriceQuotesContext()
    const [t,] = useTranslation("product_price_quote", { keyPrefix: "create" });

    const onSendRequest = async () => {
        showLoading()
        let res = await approveProductQuote();
        if (res.status) {
            Toast(res.message || '', 'success')
        } else {
            Toast(res.message || '', 'error')
        }
        hideLoading()
    }

    return (
        <div className="w-full flex flex-row">
            <div className="flex-[3] flex flex-col bg-gray-50 px-10 py-5 h-[600px] overflow-y-auto">
                <ReviewQuoteBill />
            </div>
            <div className=" min-h-[600px] flex-1 p-3">
                <div className="flex h-[80px] flex-col items-center justify-center border border-gray-100 p-3">
                    {data.approval_status == APPROVE_PRODUCT_QUOTE_SHEET_TYPE.UNAPPROVED && <span className="font-medium text-lg">{t("pending_approval")}</span>}
                    {data.approval_status == APPROVE_PRODUCT_QUOTE_SHEET_TYPE.WAIT_APPROVE && <span className="font-medium text-lg">{t("waiting_approval")}</span>}
                    {data.approval_status == APPROVE_PRODUCT_QUOTE_SHEET_TYPE.APPROVED && <span className="font-medium text-lg">{t("approved")}</span>}
                    {data.approval_status == APPROVE_PRODUCT_QUOTE_SHEET_TYPE.REJECT && <span className="font-medium text-lg">{t("rejected")}</span>}
                    {data.approval_status == APPROVE_PRODUCT_QUOTE_SHEET_TYPE.UNAPPROVED && <button
                        onClick={() => onSendRequest()}
                        className="w-full flex flex-row justify-end">
                        <span className="text-blue-400">{t("send_request")}</span>
                    </button>}
                </div>
            </div>
        </div>
    )
})
