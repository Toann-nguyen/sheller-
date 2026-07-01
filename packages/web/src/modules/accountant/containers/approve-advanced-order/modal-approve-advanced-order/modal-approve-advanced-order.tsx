import { Modal } from 'antd';
import { ADVANCE_REFUND_MONEY_STATUS, AdvancedOrderTemplateModel, INDIVIDUAL_APPROVAL_STATUS } from 'core-model';
import { observer } from 'mobx-react';
import { forwardRef, useImperativeHandle, useRef, useState } from 'react';
import { useTranslation } from 'react-i18next';
import { PrintPreviewAdvancedOrderBill } from 'src/based/containers/print-template/advanced-orrder/print-preview-approve-advanced-orrder-bill';
import { Colors } from 'web-assets';
import { ButtonAdd, ButtonBase, ButtonIcon, IconBase } from 'web-components';
import "./modal-approve-advanced-order.css";
const {confirm} = Modal

interface IProps {
  status?: ADVANCE_REFUND_MONEY_STATUS
  dataBill: AdvancedOrderTemplateModel
  onApprove: (approval_status: INDIVIDUAL_APPROVAL_STATUS) => void
}

export const ModalPreviewAdvancedOrderBill = observer(forwardRef(({ status, dataBill, onApprove }: IProps, ref) => {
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
      content: t("confirm_approve_advanced_order"),
      onOk() {
        onApprove(INDIVIDUAL_APPROVAL_STATUS.INDIVIDUAL_APPROVAL_STATUS_OK)
      }
    })
  }

  const onRejectRequest = () => {
    confirm({
      title: t("warning"),
      content: t("reject_approve_advanced_order"),
      onOk() {
        onApprove(INDIVIDUAL_APPROVAL_STATUS.INDIVIDUAL_APPROVAL_STATUS_REJECTED)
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
      className='modal-approve-advanced-order'
      style={{ top: "5vh", padding: 0, paddingLeft: "12%", paddingRight: "10%" }}
      bodyStyle={{ height: "90vh", padding: 0 }}
      closable={false}
      width={"100vw"}
      footer={null}
      open={openModal} >
      <div className='h-full w-full flex flex-col'>
        <div className='flex flex-row justify-between items-center p-2 border-b border-gray-100'>
          <span className='text-llg font-medium'>{t("approve_advanced_order")}</span>
          <ButtonIcon
            size='xs'
            icon='close-outline'
            onClick={() => onCloseModal()}
          />
        </div>
        <div className='w-full h-full overflow-y-auto flex flex-row bg-gray-50 justify-center'>
          <div className='w-2/3'>
            <PrintPreviewAdvancedOrderBill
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
          {status === ADVANCE_REFUND_MONEY_STATUS.STATUS_APPROVAL && <ButtonAdd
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
            size="small" />}
        </div>
      </div>
    </Modal >
  )
}));
