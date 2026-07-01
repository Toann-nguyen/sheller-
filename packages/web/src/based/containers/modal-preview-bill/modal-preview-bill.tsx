import { Modal } from 'antd';
import { observer } from 'mobx-react';
import { forwardRef, useImperativeHandle, useRef, useState } from 'react';
import { useTranslation } from 'react-i18next';
import { useReactToPrint } from 'react-to-print';
import { downloadPdf, showLoading } from 'web-common';
import { ButtonAdd, ButtonBase, ButtonIcon, IconBase } from 'web-components';
import "./style/modal-preview-bill.css";

interface IProps {
    fileName: string,
    template: React.ReactNode
}

export const ModalPreviewBillPrintTemplate = observer(forwardRef(({ fileName, template }: IProps, ref) => {
    const [t, i18n, ready] = useTranslation("accountant", { keyPrefix: "list" });
    const [openModal, setOpenModal] = useState<boolean>(false)
    const componentRef = useRef<any>();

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

    const onDownloadPdf = async () => {
        try {
            showLoading();
            const element = componentRef.current as HTMLElement;
            await downloadPdf(element, fileName);
        } catch (error) {
            console.warn(error);
        }
    };

    useImperativeHandle(ref, () => ({
        componentRef,
        open: onOpenModal,
        close: onCloseModal,
    }))

    return (
        <Modal
            className='modal-preview-expensediture'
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
                <div className='w-2/3 h-full flex flex-row bg-gray-50 justify-center overflow-y-auto'>
                    {template}
                </div>
                <div className="flex flex-row p-3 justify-end space-x-2 border-t border-gray-100">
                    <ButtonAdd
                        menus={[
                            {
                                key: '1',
                                icon: <IconBase icon='download-outline' size={'16px'} />,
                                label: t('download_bill'),
                                onClick: () => {
                                    onDownloadPdf()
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
