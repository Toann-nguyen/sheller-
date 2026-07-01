import { Modal } from 'antd';
import { APPROVE_PAYMENT_ORDER_TYPE, PaymentOrderTemplateModel } from 'core-model';
import { observer } from 'mobx-react';
import { forwardRef, useImperativeHandle, useRef, useState } from 'react';
import { useTranslation } from 'react-i18next';
import { PrintPreviewPaymentOrderBill } from 'src/based/containers/print-template/payment-orrder/print-preview-approve-payment-orrder-bill';
import { Colors } from 'web-assets';
import { ButtonAdd, ButtonBase, ButtonIcon, IconBase } from 'web-components';
import "./modal-approve-payment-order.css";
const {confirm } = Modal

interface IProps {
    dataBill: PaymentOrderTemplateModel
    onApprove: (approval_status: APPROVE_PAYMENT_ORDER_TYPE) => void
}

export const ModalPreviewPaymentOrderBill = observer(forwardRef(({ dataBill, onApprove }: IProps, ref) => {
    const [t, i18n, ready] = useTranslation("payment-order");
    const [openModal, setOpenModal] = useState<boolean>(false)
    const componentRef = useRef<any>();
    const contentRef = useRef<any>();
    const headerRef = useRef<any>();
    const footerRef = useRef<any>();

    const onCloseModal = () => {
        setOpenModal(false)
    }
    const onOpenModal = () => {
        setOpenModal(true)
    }

    const modalConfirmApprove = () => {
        confirm({
          title: t("warning"),
          content: t("confirm_approve_payment_order"),
          onOk() {
            onApprove(APPROVE_PAYMENT_ORDER_TYPE.APPROVE)
          }
        })
      }

    
      const onRejectRequest = () => {
        confirm({
          title: t("warning"),
          content: t("reject_approve_payment_order"),
          onOk() {
            onApprove(APPROVE_PAYMENT_ORDER_TYPE.REJECT)
          }
        })
      }

    useImperativeHandle(ref, () => ({
        componentRef,
        open: onOpenModal,
        close: onCloseModal,
    }))

    return (
        <Modal
            className='modal-preview-approve-payment-order'
            style={{ top: "5vh", padding: 0, paddingLeft: "12%", paddingRight: "10%" }}
            bodyStyle={{ height: "90vh", padding: 0 }}
            closable={false}
            width={"100vw"}
            footer={null}
            open={openModal} >
            <div className='h-full w-full flex flex-col'>
                <div className='flex flex-row justify-between items-center p-2 border-b border-gray-100'>
                    <span className='text-llg font-medium'>{t("approve_payment_order")}</span>
                    <ButtonIcon
                        size='xs'
                        icon='close-outline'
                        onClick={() => onCloseModal()}
                    />
                </div>
                <div className='w-full h-full overflow-y-auto flex flex-row bg-gray-50 justify-center'>
                    <div className='w-2/3'>
                        <PrintPreviewPaymentOrderBill
                            pageSize='A4'
                            dataBill={dataBill}
                            componentRef={componentRef}
                            headerRef={headerRef}
                            footerRef={footerRef}
                            contentRef={contentRef} />
                    </div>
                </div>
                <div className="flex flex-row p-3 justify-end space-x-2 border-t border-gray-100">
                    <ButtonBase
                        template="ActionBase"
                        label={t("close")!}
                        onClick={() => onCloseModal()}
                        size="xs"
                    />
                    <ButtonAdd
                        menus={[
                            {
                                key: '1',
                                icon: <IconBase color={Colors.red[300]} icon='close-outline' size={'16px'} />,
                                label: <span className='text-red-300'>{t('decline')}</span>,
                                onClick: () => {
                                    onRejectRequest()
                                }
                            },
                        ]}
                        label={t("accepted")!}
                        template="ActionBlue"
                        iconLeft="stamp-outline1"
                        onClick={() => {
                            modalConfirmApprove()
                        }}
                        size="small" />
                </div>
            </div>
        </Modal >
    )
}));
