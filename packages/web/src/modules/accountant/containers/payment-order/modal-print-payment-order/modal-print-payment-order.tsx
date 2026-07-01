import { Modal } from 'antd';
import { PaymentOrderTemplateModel } from 'core-model';
import { observer } from 'mobx-react';
import { forwardRef, useImperativeHandle, useRef, useState } from 'react';
import { useTranslation } from 'react-i18next';
import { useReactToPrint } from 'react-to-print';
import { ViewSetting } from 'src/based/containers/modal-print-bill-common/view-setting';
import { PrintPreviewPaymentOrderBill } from 'src/based/containers/print-template/payment-orrder/print-preview-approve-payment-orrder-bill';
import { useWindowSize } from 'web-common';
import "./modal-print-payment-order.css";

interface IProps {
    dataBill: PaymentOrderTemplateModel
}

export const ModalPreviewPrintPaymentOrderBill = observer(forwardRef(({ dataBill }: IProps, ref) => {
    const [t, i18n, ready] = useTranslation("payment-order");
    const [openModal, setOpenModal] = useState<boolean>(false)
    const componentRef = useRef<any>();
    const contentRef = useRef<any>();
    const headerRef = useRef<any>();
    const footerRef = useRef<any>();
    const [isDownloading, setIsDownloading] = useState<boolean>(false)
    const [width, height] = useWindowSize()

    const handlePrintContract = useReactToPrint({
        pageStyle: `@media print {
            @page { size: A4; }
            .dx-quill-container ql-container ql-disabled{
                border: none;
            }
         }`,
        content: () => componentRef.current
    })

    const onCloseModal = () => {
        setOpenModal(false)
    }
    const onOpenModal = () => {
        setOpenModal(true)
    }

    useImperativeHandle(ref, () => ({
        componentRef,
        open: onOpenModal,
        close: onCloseModal,
    }))

    const dataSettingView = [
        {
            title: t("signature"),
            list: [
                {
                    title: t("cashier"),
                    key: "is_cashier"
                },
                {
                    title: t("accountant"),
                    key: "is_accountant"
                },
            ]
        },
        {
            title: t("footer_and_marker"),
            list: [
                {
                    title: t("professional"),
                    key: "is_profresinal"
                },
                {
                    title: t("display_footer"),
                    key: "is_display_footer"
                },
            ]
        }
    ]

    return (
        <Modal
            className='modal-preview-approve-payment-order'
            style={{ top: "5vh", padding: 0, paddingLeft: "12%", paddingRight: "10%" }}
            bodyStyle={{ height: "90vh", padding: 0 }}
            closable={false}
            width={"100vw"}
            footer={null}
            open={openModal} >
            <div className='h-full w-full flex flex-row '>
                <div className='flex flex-col w-full'>
                    <div className='w-full h-full p-10 overflow-y-auto flex flex-row bg-gray-50 justify-center'>
                        <div className='w-4/5'>
                            <PrintPreviewPaymentOrderBill
                                pageSize='A4'
                                dataBill={dataBill}
                                componentRef={componentRef}
                                headerRef={headerRef}
                                footerRef={footerRef}
                                contentRef={contentRef} />
                        </div>
                    </div>
                </div>
                <ViewSetting dataPrintSeting={dataSettingView || []} refObject={componentRef} onCloseModal={onCloseModal} />
            </div>
        </Modal >
    )
}));
