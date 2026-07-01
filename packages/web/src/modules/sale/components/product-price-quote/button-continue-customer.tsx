import { ExclamationCircleOutlined } from '@ant-design/icons';
import { pdf } from '@react-pdf/renderer';
import { Modal } from 'antd';
import { getImageViewUrl } from 'core-common';
import { APPROVE_PRODUCT_QUOTE_SHEET_TYPE, CONTACT_JOB_TYPE, PRODUCT_QUOTE_SHEET_TYPE } from "core-model";
import { useCreateProductPriceQuotesContext, useManageProductQuoteBillTypesContext } from "core-modules";
import { ProductQuoteAPI } from "core-server";
import { useCoreStores } from 'core-store';
import { observer } from "mobx-react";
import moment from 'moment';
import { useTranslation } from "react-i18next";
import { Colors } from "web-assets";
import { hideLoading, showLoading } from "web-common";
import { ButtonAdd, ButtonBase, IconBase, Toast } from "web-components";
import { ProductQuote } from '../../containers/product-price-quote/creat-product-price-quote/review-quote/quote-bill';
import { ButotnDownloadPdf } from '../../containers/product-price-quote/modal-print/lbutton-download-pdf';
const { confirm } = Modal

type NextStepType = "save" | "save_and_continue" | "print" | "download" | "cancel" | "close"

interface Iprops {
    onOpenModalPrint?: () => void;
}

export const ButtonContinueCustom = observer(({ onOpenModalPrint }: Iprops) => {
    const [t,] = useTranslation("product_price_quote", { keyPrefix: "create" });
    const [t2, i18n, ready] = useTranslation("warehouse-print-modal");
    const { data, onSaveData, onNextStep, validateFuntion, uploadDocumentsV2, updateProductQuoteStatus, onClear } = useCreateProductPriceQuotesContext()
    const { onRefresh, setCreateOrUpdate } = useManageProductQuoteBillTypesContext()
    const { cacheStore: { infoCompany } } = useCoreStores()

    const openModalCancelQuote = () => {
        confirm({
            title: t('warning'),
            content: t('ask_cancel_quote'),
            okText: t('confirm'),
            onOk() {
                handleCancelProductQuote()
            },
            onCancel() {
                console.log('Cancel');
            },
        })
    }

    const onToggleAction = (type: NextStepType) => {
        if (type == "save") {
            onActionSave()
        }
        if (type == "save_and_continue") {
            onActionSaveAndContinue()
        }
        if (type == "print") {
            onActionPrint()
        }
        if (type == "cancel") {
            openModalCancelQuote()
        }
        if (type == "close") {
            onActionClose()
        }
    }


    const onClose = () => {
        onClear()
        onRefresh()
        setCreateOrUpdate(false)
    }

    const onActionSave = async () => {
        try {
            data.isCheckValidate = await Promise.resolve(false)
            data.isCheckValidate = await Promise.resolve(true)
            let check = await validateFuntion()
            if (!check.status) {
                return
            }
            showLoading()
            let resAPi = await onSaveData()
            if (resAPi.status) {
                data.isCheckValidate = await Promise.resolve(false)
                Toast(resAPi.message || "", "success")
                onClose()
            } else {
                Toast(resAPi.message || "", "error")
            }
            hideLoading()
        } catch (error) {
            console.warn(error)
        }
    }

    const validateStep1 = async () => {
        data.isCheckValidate = await Promise.resolve(false)
        data.isCheckValidate = await Promise.resolve(true)
        let check = await validateFuntion()
        return check.status
    }

    const validateStep2 = async () => {
        let pass = true
        if (data.approval_status != APPROVE_PRODUCT_QUOTE_SHEET_TYPE.APPROVED) {
            Toast(t('please_approve_the_quote_before_continuing') || "", "warning")
            pass = false
        }
        return pass
    }

    const validateStep3 = async () => {
        let pass = true
        if (data.quote_recipent?.isSendManual) {
            if (data.quote_recipent?.sendVia == undefined) {
                Toast(t('error_send_manually') || "", "warning")
                pass = false
            }
        }
        if (!data.quote_recipent?.isSendManual) {
            if (data.quote_recipent?.isSendAuto == false) {
                Toast(t('error_send_auto') || "", "warning")
                pass = false
            }
        }
        return pass
    }

    const nexStep = async () => {
        try {
            showLoading()
            let resAPi = await onNextStep()
            if (resAPi.status) {
                Toast(resAPi.message || "", "success")
            } else {
                Toast(resAPi.message || "", "error")
            }
            hideLoading()
        } catch (error) {
            console.warn(error)
        }
    }


    const onActionSaveAndContinue = async () => {
        try {
            if (data.step == PRODUCT_QUOTE_SHEET_TYPE.NEW) {
                let pass = await validateStep1()
                console.log(pass, "pass")
                if (pass) {
                    modalConfirmCompleteInput()
                }
                return
            }
            if (data.step == PRODUCT_QUOTE_SHEET_TYPE.ACCEPTED) {
                let pass = await validateStep2()
                if (pass) {
                    showLoading()
                    await callAsynGenFile(data, t2)
                    await uploadDocumentsV2()
                    await nexStep()
                    hideLoading()
                }
                return
            }
            if (data.step == PRODUCT_QUOTE_SHEET_TYPE.SEND_CUSTOMER) {
                let pass = await validateStep3()
                if (pass) {
                    modalAskeCareCustomeComplete()
                }
                return
            }
        } catch (error) {
            console.warn(error)
            hideLoading()
        }
    }


    const handleCancelProductQuote = async () => {
        if (data.status == PRODUCT_QUOTE_SHEET_TYPE.DRAFT) {
            return Toast(t("error_cancel_quote_unsave") || "", "warning")
        }
        showLoading()
        let res = await ProductQuoteAPI.updateProductQuoteStatus(data.id, { status: PRODUCT_QUOTE_SHEET_TYPE.CANCELED })
        if (res.Status) {
            Toast(res.Message || "", "success")
            onClose()
        } else {
            Toast(res.Message || "", "error")
        }
        hideLoading()
    }

    const modalConfirmCompleteInput = () => {
        Modal.confirm({
            title: t("warning") || "",
            icon: <ExclamationCircleOutlined />,
            content: t("ask_check_input") || "",
            okText: t("confirm") || "",
            cancelText: t("cancel") || "",
            onOk: async () => await nexStep(),
        });
    }

    const modalAskeCareCustomeComplete = () => {
        Modal.confirm({
            title: t("warning") || "",
            icon: <ExclamationCircleOutlined />,
            content: t("ask_check_send_quote") || "",
            okText: t("confirm") || "",
            cancelText: t("cancel") || "",
            onOk: async () => await nexStep(),
        });
    }

    const onActionPrint = async () => {
        data.activePrint = true
    }
    const onActionDownload = async (e, callAsync) => {
        try {
            await callAsync(data)
        } catch (error) {
            console.warn(error)
        }
    }

    const onActionClose = async () => {
        onClear()
    }

    const callAsynGenFile = async (data, t) => {
        const fileName = `ORES_Bao_gia` + "_" + moment().format("DD/MM/YYYY") + ".pdf"
        let view: Object = {
            code: data?.name,
            totalProductPaymentWithShipping: data?.totalProductPaymentWithShipping,
            totalProductAmount: data?.totalProductAmount,
            totalProductPayment: data?.totalProductPayment,
            totalProductTax: data?.totalProductTax,
            quote_recipent: data.subject_type == CONTACT_JOB_TYPE.PERSONAL ? data.quote_recipent : undefined,
            enterprice: data.subject_type == CONTACT_JOB_TYPE.COMPANY ? data?.default_enterprise : undefined,
            showPrice: true,
            product_list: data?.product_list,
            created_at: data?.created_at,
            shipping_fee: data?.shipping_fee,
            infoCompany: infoCompany,
            is_profresinal: true,
            logoUrl: getImageViewUrl(infoCompany.image_ids),
            system_publisher_logo: "/images/logo2.png",
        }
        try {
            const doc = <ProductQuote data={view} tranlate={t} />;
            const asPdf = pdf([] as any); // {} is important, throws without an argument
            asPdf.updateContainer(doc);
            const blob = await asPdf.toBlob();
            let newFile = new File([blob], fileName, { type: "application/pdf" });
            data.file_send_auto = newFile
        } catch (error) {
            console.warn(error)
        }
    }

    return (
        <>
            {data.step == PRODUCT_QUOTE_SHEET_TYPE.COMPLETED
                ?
                <ButtonBase
                    size="xs"
                    label={t("complete") || ""}
                    onClick={() => onClose()}
                    template="ActionBlue"
                />
                :
                <ButtonAdd
                    menus={[
                        {
                            key: '1',
                            icon: <IconBase icon='save-outline' size={'16px'} />,
                            label: t('save'),
                            onClick: () => {
                                onToggleAction("save")
                            }
                        },
                        {
                            key: '2',
                            icon: <IconBase icon='printer-outline' size={'16px'} />,
                            label: t('print_quotation'),
                            onClick: (e) => {
                                onToggleAction("print")
                            }
                        },
                        {
                            key: '3',
                            icon: <IconBase icon='add-outline' size={'16px'} />,
                            label: <ButotnDownloadPdf
                                // onClick={onActionDownload}
                                dataMapping={data}
                                classNames=''
                                label={t('download')}
                            />,
                        },
                        {
                            key: '4',
                            icon: <IconBase icon='delete-outline' size={'16px'} color={Colors.red[500]} />,
                            label: t('cancel'),
                            style: { color: 'red' },
                            disabled: data.status == PRODUCT_QUOTE_SHEET_TYPE.DRAFT ? true : false,
                            onClick: (e) => {
                                onToggleAction("cancel")
                            }
                        },
                        {
                            key: '5',
                            icon: <IconBase icon='close-outline' size={'16px'} />,
                            label: t('close'),
                            onClick: () => {
                                onToggleAction("close")
                            }
                        },
                    ]}
                    iconLeft={"transportcost-outline"}
                    label={t("save_and_continue") || ""}
                    template='ActionBlue'
                    onClick={(e) => {
                        onToggleAction("save_and_continue")
                    }}
                />
            }
        </>
    )
})
