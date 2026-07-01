import { SEND_CUSTOMER_VIA } from "core-model";
import { useCreateProductPriceQuotesContext } from "core-modules";
import { observer } from "mobx-react";
import { useTranslation } from "react-i18next";
import { IconBase } from "web-components";
import { ReviewQuoteBill } from "../review-quote/review-quote";

export const QuotaionSheeteContentStep4 = observer(() => {
    const [t,] = useTranslation("product_price_quote", { keyPrefix: "create" });
    const { data } = useCreateProductPriceQuotesContext()

    return (
        <div className="w-full flex flex-row">
            <div className="flex-[3] flex flex-col bg-gray-50 px-10 py-5 h-[600px] overflow-y-auto">
                <ReviewQuoteBill />
            </div>
            <div className=" min-h-[600px] flex-1">
                <div className="flex flex-col p-2 bg-gray-50">
                    <span className="text-lg font-medium">{t("send_to_customer")}</span>
                </div>
                <div className="flex flex-col space-y-3 p-3">
                    <div className="flex flex-col space-y-2">
                        <span className="text-lg font-medium">{data.quote_recipent?.name}</span>
                        <div className="flex flex-col space-y-2">
                            <div className="flex flex-row space-x-2 items-center">
                                <IconBase icon="call-outline" size={16} />
                                <span>{data.quote_recipent?.phoneNumber}</span>
                            </div>
                            <div className="flex flex-row space-x-2 items-center">
                                <IconBase icon="location-outline" size={16} />
                                <span>{data.quote_recipent?.address}</span>
                            </div>
                            {data.default_enterprise?.name && <div className="flex flex-row space-x-2 items-center">
                                <IconBase icon="company-outline" size={16} />
                                <span>{data.default_enterprise.name}</span>
                            </div>}
                        </div>
                    </div>
                    {!data.quote_recipent?.isSendManual && <>
                        <div className="flex flex-col space-y-2">
                            <span className="text-lg font-medium">{t("send_via")}</span>
                            <div className="flex flex-col space-y-2">
                                <div className="flex flex-row space-x-10 items-center">
                                    <div>
                                        {data.quote_recipent?.sendVia == SEND_CUSTOMER_VIA.EMAIL &&
                                            <span>Email: {data.quote_recipent?.emmailSelected}</span>
                                        }
                                        {data.quote_recipent?.sendVia == SEND_CUSTOMER_VIA.MEDIA &&
                                            <span>Facebook/Zalo/Messenger</span>
                                        }
                                    </div>
                                </div>
                            </div>
                        </div>
                        <div className="flex flex-col space-y-2">
                            <span className="text-lg font-medium">{t("message")}</span>
                            <textarea
                                disabled={true}
                                placeholder={t("enter_message") || ""}
                                className="w-full h-[100px] border border-gray-100 p-2"
                                value={data.quote_recipent?.message}
                                onChange={(e) => data.quote_recipent!.message = e.target.value}
                            />
                        </div>
                    </>}
                </div>
            </div>
        </div>
    )
})
