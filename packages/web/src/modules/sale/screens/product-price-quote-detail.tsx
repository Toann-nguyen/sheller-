import { ExclamationCircleOutlined } from '@ant-design/icons';
import { Modal } from 'antd';
import { PRODUCT_QUOTE_SHEET_TYPE } from "core-model";
import { ProductQuoteDetailsProvider, WarehosuePrintBillProvider, useCreateProductQuote, useProductQuoteDetailsContext, useWarehosuePrintBillContext } from "core-modules";
import { DataProductPriecParamModel, ProductQuoteAPI } from "core-server";
import { observer } from "mobx-react";
import { useState } from "react";
import { useTranslation } from "react-i18next";
import { useLocation, useNavigate } from "react-router-dom";
import { hideLoading, showLoading } from "web-common";
import { ButtonAdd, ButtonBase, IconBase, Toast } from "web-components";
import { ProductInfor } from "../containers/detail-product-quote/product-infor";
import { QuottingInfor } from "../containers/detail-product-quote/quotting-infor";
import { CustomerInfor } from "../containers/detail-product-quote/sustomer-inffor";
import { ButotnDownloadPdf } from '../containers/product-price-quote/modal-print/lbutton-download-pdf';
import { ModalPrintProductQuote } from "../containers/product-price-quote/modal-print/modal-print-combo-packing";

type NextStepType = | "copy" | "print" | "download" | "preview"

export const ProductPriceQuoteDetail = observer(() => {
    const pathNames = useLocation().pathname;
    const productQuoteId = pathNames.split("/").pop()

    return (
        <WarehosuePrintBillProvider>
            <ProductQuoteDetailsProvider productQuoteId={productQuoteId!}>
                <QuoteDetail />
            </ProductQuoteDetailsProvider>
        </WarehosuePrintBillProvider>
    )
})

const QuoteDetail = observer(() => {
    const [t, i18n, ready] = useTranslation("product_price_quote", { keyPrefix: "create" });
    const item = useProductQuoteDetailsContext()
    const [data, _] = useState(new DataProductPriecParamModel())
    const { inintData } = useCreateProductQuote(data, item)
    const { dataPrint } = useWarehosuePrintBillContext()
    const [modalTemplate, setModalTemplate] = useState<"preview" | "setting" | "download" | undefined>(undefined)
    const navigation = useNavigate()

    const onToggleAction = (type: NextStepType) => {
        if (type == "print") {
            onActionPrint()
        }
        if (type == "download") {
            // onActionDownload()
        }
        if (type == "preview") {
            onPreview()
        }
        if (type == "copy") {
            onActionCopy()
        }
    }

    const handleCancelProductQuote = async (itemValue) => {
        showLoading()
        let res = await ProductQuoteAPI.updateProductQuoteStatus(item.id, { status: PRODUCT_QUOTE_SHEET_TYPE.CANCELED })
        if (res.Status) {
            Toast(res.Message || "", "success")
            navigation("/sale/expected_price")
        } else {
            Toast(res.Message || "", "error")
        }
        hideLoading()
    }

    const onPreview = async () => {
        try {
            let res = await inintData(item.id)
            if (res.status) {
                setModalTemplate("preview")
            }
        } catch (error) {
            console.warn(error)
        }
    }
    const confirm = () => {
        Modal.confirm({
            title: t("confirm_cancel_quotation_title") || "",
            icon: <ExclamationCircleOutlined />,
            content: t("confirm_cancel_quotation") || "",
            okText: t("confirm") || "",
            cancelText: t("cancel") || "",
            onOk: () => handleCancelProductQuote(item),
        });
    };

    const onActionCopy = async () => {
        try {
            showLoading()
            let res = await ProductQuoteAPI.duplicateProductQuote(item.id)
            if (res.Status) {
                Toast(res.Message || "", "success")
            } else {
                Toast(res.Message || "", "error")
            }
            hideLoading()
        } catch (error) {
            console.warn(error)
        }
    }
    const onActionPrint = async () => {
        try {
            let res = await inintData(item.id)
            if (res.status) {
                setModalTemplate("setting")
            }
        } catch (error) {
            console.warn(error)
        }
    }

    const onActionDownload = async (e, callAsync) => {
        try {
            let res = await inintData(item.id)
            if (res.status) {
                await callAsync(res.data)
            }
        } catch (error) {
            console.warn(error)
        }
    }

    const dataFilter = [
        {
            id: PRODUCT_QUOTE_SHEET_TYPE.NEW,
            label: t('create_receipt')
        },
        {
            id: PRODUCT_QUOTE_SHEET_TYPE.ACCEPTED,
            label: t('approve')
        },
        {
            id: PRODUCT_QUOTE_SHEET_TYPE.SEND_CUSTOMER,
            label: t('send_to_customer')
        },
        {
            id: PRODUCT_QUOTE_SHEET_TYPE.COMPLETED,
            label: t('complete')
        },
        {
            id: PRODUCT_QUOTE_SHEET_TYPE.CANCELED,
            label: t('cancel')
        },
    ];

    const onClose = () => {
        setModalTemplate(undefined)
    }

    return (
        <div className="w-full h-full flex flex-col overflow-y-auto">
            <div className="flex flex-row text-llg font-medium border-b border-gray-100 p-3 justify-between items-center">
                <div className="flex flex-row items-center">
                    <span>{t("quotation_details")}</span>
                    <span className="mx-2">{item.name}</span>
                    <span className="text-white bg-blue-600 self-end -skew-x-12 px-3 py-1">
                        <span className="skew-y-0">{dataFilter.find(el => el.id == item.status)?.label}</span>
                    </span>
                </div>
                <div className="flex flex-row items-center space-x-3">

                    <ButtonBase
                        disabled={item.status == PRODUCT_QUOTE_SHEET_TYPE.CANCELED || item.status == PRODUCT_QUOTE_SHEET_TYPE.COMPLETED}
                        size="xs"
                        iconLeft="close-outline"
                        template="ActionOrangeOutline"
                        label={t("cancel") || ""}
                        onClick={() => confirm()}
                    />
                    <ButtonAdd
                        menus={[
                            {
                                key: '1',
                                icon: <IconBase icon='add-outline' size={'16px'} />,
                                label: <ButotnDownloadPdf
                                    onClick={onActionDownload}
                                    classNames=''
                                    label={t('download')}
                                />,
                                onClick: () => {
                                    onToggleAction("download")
                                }
                            },
                            {
                                key: '2',
                                icon: <IconBase icon='eye-outline' size={'16px'} />,
                                label: t('preview'),
                                onClick: () => {
                                    onToggleAction("preview")
                                }
                            },
                            {
                                key: '3',
                                icon: <IconBase icon='duplicate-outline' size={'16px'} />,
                                label: t('create_copy'),
                                onClick: () => {
                                    onToggleAction("copy")
                                }
                            },
                        ]}
                        iconLeft={"printer-outline"}
                        label={t("print_quotation") || ""}
                        template='ActionBlueOutline'
                        onClick={() => onToggleAction("print")}
                    />
                </div>
            </div>
            <div className="flex flex-col space-y-3 p-3">
                <div className="flex flex-row space-x-3">
                    <CustomerInfor />
                    <QuottingInfor />
                </div>
                <ProductInfor />
            </div>
            {modalTemplate == "preview" && <ModalPrintProductQuote
                label={t("preview")!}
                type="preview"
                dataMapping={data}
                isOpen={modalTemplate == "preview"}
                onCloseModal={() => onClose()}
            />}
            {modalTemplate == "setting" && <ModalPrintProductQuote
                label={t("print_quotation")!}
                type="setting"
                isOpen={modalTemplate == "setting"}
                dataMapping={data}
                onCloseModal={() => onClose()}
            />}
        </div>
    )
})