import { Dropdown } from "antd";
import { SEND_CUSTOMER_VIA } from "core-model";
import { useCreateProductPriceQuotesContext } from "core-modules";
import { observer } from "mobx-react";
import { useTranslation } from "react-i18next";
import { CheckBox, CheckBoxRadius, IconBase, Toast } from "web-components";
import { ReviewQuoteBill } from "../review-quote/review-quote";

export const QuotaionSheeteContentStep3 = observer(() => {
    const { data } = useCreateProductPriceQuotesContext()
    const [t,] = useTranslation("product_price_quote", { keyPrefix: "create" });

    const handleCheckMail = () => {
        if (data.quote_recipent?.emails?.length == 0) {
            return Toast(t("emty_email")!, "warning")
        }
    }

    return (
        <div className="w-full flex flex-row">
            <div className="flex-[3] flex flex-col bg-gray-50 px-10 py-5 h-[600px] overflow-y-auto border-r border-gray-100">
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
                    <div className="flex flex-col space-y-2">
                        <div className="flex flex-row justify-between items-center">
                            <span className="text-lg font-medium">{t("send_via")}</span>
                            <CheckBoxRadius
                                primary
                                label={t("manual") || ""}
                                checked={data.quote_recipent?.isSendManual}
                                onChange={(value) => {
                                    data.quote_recipent!.isSendManual = value;
                                    data.quote_recipent!.sendVia = SEND_CUSTOMER_VIA.MANUAL
                                }}
                            />
                        </div>
                        <div className="flex flex-col space-y-2">
                            <div className="flex flex-row space-x-10 items-center">
                                <CheckBox
                                    disabled={data.quote_recipent?.isSendManual}
                                    size="xs"
                                    label={t("email") || ""}
                                    checked={data.quote_recipent?.sendVia == SEND_CUSTOMER_VIA.EMAIL}
                                    onChange={(value) => {
                                        if (value) {
                                            data.quote_recipent!.sendVia = SEND_CUSTOMER_VIA.EMAIL
                                        } else {
                                            data.quote_recipent!.sendVia = undefined
                                        }
                                    }}
                                />
                                <Dropdown
                                    menu={{
                                        items: data.quote_recipent?.emails?.map(x => ({ label: x, key: x })) || [],
                                        onClick: ({ key }) => {
                                            console.log(key, "key")
                                            // handleCheckMail(key)
                                            data.quote_recipent!.emmailSelected = key
                                            data.quote_recipent!.sendVia = SEND_CUSTOMER_VIA.EMAIL
                                        }
                                    }}
                                    trigger={["click"]}
                                >
                                    <button
                                        onClick={(e) => {
                                            handleCheckMail()
                                        }
                                        }
                                        className="flex flex-row items-center space-x-2">
                                        <span>{data.quote_recipent?.emmailSelected ? data.quote_recipent?.emmailSelected : t("select_email")}</span>
                                        <IconBase icon="arrowdown" size={16} />
                                    </button>
                                </Dropdown>
                            </div>
                            <CheckBox
                                disabled={data.quote_recipent?.isSendManual}
                                size="xs"
                                label={"Facebook/ Zalo/Messenger"}
                                checked={data.quote_recipent?.sendVia == SEND_CUSTOMER_VIA.MEDIA}
                                onChange={(value) => {
                                    if (value) {
                                        data.quote_recipent!.sendVia = SEND_CUSTOMER_VIA.MEDIA
                                    } else {
                                        data.quote_recipent!.sendVia = undefined
                                    }
                                }}
                            />
                        </div>
                    </div>
                    <div className="flex flex-col space-y-2">
                        <span className="text-lg font-medium">{t("message")}</span>
                        <textarea
                            disabled={data.quote_recipent?.isSendManual}
                            placeholder={t("enter_message") || ""}
                            className="w-full h-[100px] border border-gray-100 p-2 outline-none"
                            value={data.quote_recipent?.message}
                            onChange={(e) => data.quote_recipent!.message = e.target.value}
                        />
                    </div>
                    <CheckBox
                        size="xs"
                        label={t("manual_send") || ""}
                        checked={data.quote_recipent?.sendVia == SEND_CUSTOMER_VIA.MANUAL}
                        onChange={(value) => {
                            if (value) {
                                data.quote_recipent!.sendVia = SEND_CUSTOMER_VIA.MANUAL
                            } else {
                                data.quote_recipent!.sendVia = undefined
                            }
                        }}
                    />
                    {/* {data.quote_recipent?.isSendManual && <CheckBox
                        size="xs"
                        label={t("manual_send") || ""}
                        checked={data.quote_recipent?.sendVia == SEND_CUSTOMER_VIA.MANUAL}
                        onChange={(value) => {
                            if (value) {
                                data.quote_recipent!.sendVia = SEND_CUSTOMER_VIA.MANUAL
                            } else {
                                data.quote_recipent!.sendVia = undefined
                            }
                        }}
                    />}
                    {!data.quote_recipent?.isSendManual && <CheckMark
                        size="medium"
                        secondary
                        disabled={true}
                        label={t("auto_send_complete") || ""}
                        checked={data.quote_recipent?.isSendAuto}
                        onChange={(value) => {
                            if (value) {
                                data.quote_recipent!.sendVia = SEND_CUSTOMER_VIA.MANUAL
                            } else {
                                data.quote_recipent!.sendVia = undefined
                            }
                        }}
                    />} */}
                </div>
            </div>
        </div >
    )
})
