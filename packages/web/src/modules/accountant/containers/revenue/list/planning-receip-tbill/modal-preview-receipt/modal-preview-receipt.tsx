import { Modal } from 'antd';
import { ReceiptPrintTemplateModal } from 'core-model';
import { observer } from 'mobx-react';
import { forwardRef, useImperativeHandle, useRef, useState } from 'react';
import { useTranslation } from 'react-i18next';
import { useReactToPrint } from 'react-to-print';
import { ButtonAdd, ButtonBase, ButtonIcon, IconBase } from 'web-components';
import { PrintPreviewReceipt } from 'web-container';
import { ButotnDownloadReceiptPdf } from './lbutton-download-receipt-pdf';
import "./modal-preview-receipt.css";

interface IProps {
    dataBill: ReceiptPrintTemplateModal
}

export const ModalPreviewReceipt = observer(forwardRef(({ dataBill }: IProps, ref) => {
    const [t, i18n, ready] = useTranslation("accountant", { keyPrefix: "list" });
    const [openModal, setOpenModal] = useState<boolean>(false)
    const componentRef = useRef<any>();
    const contentRef = useRef<any>();
    const headerRef = useRef<any>();
    const footerRef = useRef<any>();

    const handlePrintContract = useReactToPrint({
        pageStyle: `@media print {
            @page {
                size: ${210}mm ${297}mm;
              margin: 0;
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

    const onActionDownload = async (e, callAsync) => {
        try {
            await callAsync(dataBill)
        } catch (error) {
            console.warn(error)
        }
    }

    useImperativeHandle(ref, () => ({
        componentRef,
        open: onOpenModal,
        close: onCloseModal,
    }))

    return (
        <Modal
            className='modal-preview-receipt'
            style={{ top: "5vh", padding: 0, paddingLeft: "12%", paddingRight: "10%" }}
            bodyStyle={{ height: "90vh", padding: 0 }}
            closable={false}
            width={"100vw"}
            footer={null}
            open={openModal} >
            <div className='h-full w-full flex flex-col'>
                <div className='flex flex-row justify-between items-center p-2 border-b border-gray-100'>
                    <span className='text-llg font-medium'>{t("preview")}</span>
                    <ButtonIcon
                        size='xs'
                        icon='close-outline'
                        onClick={() => onCloseModal()}
                    />
                </div>
                <div className='w-full h-full overflow-y-auto flex flex-row bg-gray-50 justify-center'>
                    <div className='w-full overflow-y-auto flex justify-center'>
                        <div className='w-2/3'>
                            <div className='w-full scale-[80%] bg-orange-100 -translate-y-[10%]'>
                                <PrintPreviewReceipt
                                    pageSize='A4'
                                    dataBill={dataBill}
                                    componentRef={componentRef}
                                    headerRef={headerRef}
                                    footerRef={footerRef}
                                    contentRef={contentRef} />

                            </div>
                        </div>
                    </div>
                </div>
                <div className="flex flex-row p-3 justify-end space-x-2 border-t border-gray-100">
                    <ButtonAdd
                        menus={[
                            {
                                key: '1',
                                icon: <IconBase icon='download-outline' size={'16px'} />,
                                label: <ButotnDownloadReceiptPdf
                                    onClick={onActionDownload}
                                    classNames=''
                                    label={t('download_bill')}
                                />,
                                onClick: () => {
                                }
                            },
                        ]}
                        label={t("print_bill")!}
                        template="ActionBase"
                        iconLeft="printer-outline"
                        onClick={() => {
                            handlePrintContract()
                        }}
                        size="xs" />
                    <ButtonBase
                        template="ActionBlue"
                        label={t("close1")!}
                        onClick={() => onCloseModal()}
                        size="xs"
                    />
                </div>
            </div>
        </Modal >
    )
}));
