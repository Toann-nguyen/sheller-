import { getImageViewUrl } from "core-common";
import { ReceiptPrintTemplateModal } from "core-model";
import { useCreateReceiptBillsContext } from "core-modules";
import { useCoreStores } from "core-store";
import { observer } from "mobx-react";
import { useMemo, useRef } from "react";
import { useTranslation } from "react-i18next";
import { useReactToPrint } from 'react-to-print';
import { ButtonAdd, ButtonBase, IconBase } from "web-components";
import { PrintPreviewReceipt } from "web-container";
import { ButotnDownloadReceiptPdf } from "./modal-preview-receipt/lbutton-download-receipt-pdf";
import { ModalPreviewReceipt } from "./modal-preview-receipt/modal-preview-receipt";

type ActionType = "create" | "print" | "download"

export const HeaderReceiptBillToobar = observer(() => {
    const [t, i18n, ready] = useTranslation('accountant', { keyPrefix: 'receipt_bill' });
    const modalRef = useRef<any>();
    const componentRef = useRef<any>();
    const contentRef = useRef<any>();
    const headerRef = useRef<any>();
    const footerRef = useRef<any>();
    const { data } = useCreateReceiptBillsContext()
    const { sessionStore, cacheStore: { infoCompany } } = useCoreStores()

    let dataBill = useMemo(() => {
        let newbill: ReceiptPrintTemplateModal = {
            header: {
                code: data.collection?.code ? data.collection.code : "",
                amount: data.collection.real_bill_amount ? (data.collection.real_bill_amount) : (data.expect_bill_amount),
                created_at: data.collection.collected_date,
            },
            code: data.collection?.code ? data.collection.code : "",
            amount: data.collection.real_bill_amount ? (data.collection.real_bill_amount) : (data.expect_bill_amount),
            created_at: data.collection.collected_date,
            order: {
                code: data.collection?.order?.code ? data.collection?.order?.code : data.orderSelect?.code,
            },
            contract: {
                contract_number: data.collection?.contract?.contract_number ? data.collection?.contract?.contract_number : undefined,
            },

            payer_name: data.collection?.payerInformation?.name ? data.collection?.payerInformation?.name : data.payerInformation?.name,
            reason: data.collection?.payerInformation?.reason_for_payment ? data.collection?.payerInformation?.reason_for_payment : data.payerInformation?.reason_for_payment,
            payer_address: data.collection?.payerInformation?.address?.address ? data.collection?.payerInformation?.address?.address : data.payerInformation?.address?.address,
            province: data.collection?.payerInformation?.address?.province ? data.collection?.payerInformation?.address?.province : data.payerInformation?.address?.province,
            district: data.collection?.payerInformation?.address?.district ? data.collection?.payerInformation?.address?.district : data.payerInformation?.address?.district,
            ward: data.collection?.payerInformation?.address?.ward ? data.collection?.payerInformation?.address?.ward : data.payerInformation?.address?.ward,

            created_by: {
                id: sessionStore.profile?.id,
                fullname: sessionStore.profile?.fullname,
            },
            money_account: data.collection?.money_account_select ? data.collection.money_account_select : undefined,
            payment_method: data.collection?.payment_method ? data.collection?.payment_method : undefined,
            footer: {
                infoCompany: infoCompany,
                logoUrl: getImageViewUrl(infoCompany.image_ids),
                system_publisher_logo: "/images/logo2.png",
            }
        }
        return newbill
    }, [JSON.stringify(data)])

    const onToggleAction = (type: ActionType) => () => {

        if (type === "print") {
            handlePrintContract()
        }
        if (type === "download") {
        }
    }
    const handlePrintContract = useReactToPrint({
        pageStyle: `@media print {
            @page { size: A4; }
            .dx-quill-container ql-container ql-disabled{
                border: none;
            }
         }`,
        content: () => componentRef.current
    })

    const onActionDownload = async (e, callAsync) => {
        try {
            await callAsync(dataBill)
        } catch (error) {
            console.warn(error)
        }
    }

    return (
        <div className="flex flex-row px-3 py-2 justify-between border-b items-center">
            <span className="text-llg font-medium">{t("header")}</span>
            <div className="flex flex-row space-x-2">
                <ButtonBase
                    label={t("preview")!}
                    iconLeft='eye-outline'
                    size='xs'
                    template='ActionBlueNoBorder'
                    onClick={() => {
                        modalRef.current?.open()
                    }}
                />
                <ButtonAdd
                    menus={[
                        {
                            key: '1',
                            icon: <IconBase icon='download-outline' size={'16px'} />,
                            label: <ButotnDownloadReceiptPdf
                                onClick={onActionDownload}
                                classNames=''
                                label={t('download')}
                            />,
                            onClick: () => { }
                        },
                    ]}
                    iconLeft={"printer-outline"}
                    label={t("print_bill") || ""}
                    template='ActionBlue'
                    onClick={onToggleAction("print")}
                />
            </div>
            <div className="fixed top-0 -left-[200%]">
                <PrintPreviewReceipt
                    pageSize='A4'
                    dataBill={dataBill}
                    componentRef={componentRef}
                    headerRef={headerRef}
                    footerRef={footerRef}
                    contentRef={contentRef} />
            </div>
            <ModalPreviewReceipt dataBill={dataBill} ref={modalRef} />
        </div>
    )
})
