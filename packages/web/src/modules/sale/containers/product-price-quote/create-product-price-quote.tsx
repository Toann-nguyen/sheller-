

import { Modal } from "antd"
import { SEND_CUSTOMER_VIA } from "core-model"
import { useCreateProductPriceQuotesContext, useManageProductQuoteBillTypesContext } from "core-modules"
import { observer } from "mobx-react"
import { useEffect } from "react"
import { useTranslation } from "react-i18next"
import { BroadcastService } from "src/based/common/utils/broadcast-service"
import { IBroadCastMessage } from "src/based/types"
import { hideLoading, showLoading } from "web-common"
import { ButtonBase, Toast } from "web-components"
import { ButtonContinueCustom } from "../../components/product-price-quote/button-continue-customer"
import { HeaderCreateQuote } from "./creat-product-price-quote/header-create-quote"
import { QuotaionSheeteContentStep1 } from "./creat-product-price-quote/step1/quotation-sheet-content-step1"
import { QuotaionSheeteContentStep2 } from "./creat-product-price-quote/step2/quotation-sheet-content-step2"
import { QuotaionSheeteContentStep3 } from "./creat-product-price-quote/step3/quotation-sheet-content-step3"
import { QuotaionSheeteContentStep4 } from "./creat-product-price-quote/step4/quotation-sheet-content-step4"
import { StepTrackbar } from "./step-track-bar"
const { confirm } = Modal

export const CreateProducPriceQuote = observer(() => {
    const [t,] = useTranslation("product_price_quote", { keyPrefix: "create" });
    const { data, onClear, inintData, loading, onSendEmailContact } = useCreateProductPriceQuotesContext()
    const { setCreateOrUpdate, onRefresh } = useManageProductQuoteBillTypesContext()

    const onClose = () => {
        onClear()
        onRefresh()
        setCreateOrUpdate(false)
    }

    const validateSendEmail = () => {
        let pass = true
        if (data.quote_recipent?.sendVia == SEND_CUSTOMER_VIA.EMAIL) {
            if (data.quote_recipent?.emmailSelected == "") {
                Toast(t("error_email")!, "error")
                return pass = false
            }
            if (data.quote_recipent?.message == "") {
                Toast(t("error_message")!, "error")
                return pass = false
            }
        }
        if (data.quote_recipent?.sendVia == SEND_CUSTOMER_VIA.MEDIA) {
            if (data.quote_recipent?.message == "") {
                Toast(t("error_message")!, "error")
                return pass = false
            }
            window.alert("Tính năng gửi qua meida Cchưa hỗ trợ")
            return pass = false
        }
        return pass
    }

    const updateEmailConfirmState = () => {
        data.quote_recipent!.isSendAuto = true
        data.pdf_id = data.documents?.id
    }

    const openModalCancelQuote = async (callAsync) => {
        return new Promise((resolve) => {
            confirm({
                title: t('warning'),
                content: t('warning_send_email'),
                okText: t('confirm'),
                onOk() {
                    resolve(callAsync(true));
                },
                onCancel() {
                    resolve(callAsync(false));
                },
            });
        });
    }


    const checkSended = async () => {
        let callback: (value) => Promise<boolean> = async (value) => {
            return Promise.resolve(value)
        }
        if (data.quote_recipent?.isSendAuto) {
            return await openModalCancelQuote(callback)
        }
        return callback(true)
    }

    const handleSendEmail = async () => {
        let check = validateSendEmail()
        if (check) {
            let checkSend = await checkSended()
            if (checkSend) {
                let res = await onSendEmailContact()
                if (res.status) {
                    Toast(res.message, "success")
                    updateEmailConfirmState()
                } else {
                    Toast(res.message, "error")
                }
            }
        }

    }

    useEffect(() => {
        const broadcastService = BroadcastService.getInstance('my-channel');
        const observer = (msg: IBroadCastMessage) => {
            if (data.step == 2) {
                let { trigger, entity_id, action } = msg;
                if (data.id == entity_id && Boolean(trigger)) {
                    if (action == "update") {
                        inintData(entity_id)
                    }
                }
            }
        };
        broadcastService.subscribe(observer);
        return () => {
            broadcastService.unsubscribe(observer);
        };
    }, [data]);

    useEffect(() => {
        if (loading) {
            showLoading()
        } else {
            hideLoading()
        }
        return () => {
            hideLoading()
        }
    }, [loading])

    return (
        <div className=" w-full">
            <HeaderCreateQuote />
            <StepTrackbar />
            {data.step == 1 &&
                <QuotaionSheeteContentStep1 />
            }
            {data.step == 2 &&
                <QuotaionSheeteContentStep2 />
            }
            {data.step == 3 &&
                <QuotaionSheeteContentStep3 />
            }
            {data.step == 4 &&
                <QuotaionSheeteContentStep4 />
            }
            <div className=" w-full flex flex-row justify-end py-2.5 px-3 gap-x-2 border-y border-gray-100">
                <ButtonBase label={t("close")!} onClick={() => onClose()} size="xs" />
                {/* {data.step == 3 && !data.quote_recipent?.isSendManual &&
                    <ButtonBase
                        onClick={() => handleSendEmail()}
                        iconLeft="send-outline"
                        template="ActionBlueOutline" label={t("send_quote")!} size="xs" />} */}
                <ButtonContinueCustom />
            </div>
        </div>
    )
})
