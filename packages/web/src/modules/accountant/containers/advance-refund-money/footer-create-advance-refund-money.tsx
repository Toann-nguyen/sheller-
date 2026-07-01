import { Modal } from "antd"
import { ADVANCE_REFUND_MONEY_STATUS, INDIVIDUAL_APPROVAL_STATUS } from "core-model"
import { useCreateAdvanceRefundMoneyContext, useCreateTransferWithdrawalMoneyContext, useManagementAdvanceMoneyContext } from "core-modules"
import { isObject } from "lodash"
import { observer } from "mobx-react"
import { useState } from "react"
import { useTranslation } from "react-i18next"
import { ModalTransferAdvanceMoney } from "src/modules/accountant/containers/advance-refund-money/modal-transfer-advance-money/modal-transfer-advance-money"
import { Colors } from "web-assets"
import { hideLoading, showLoading } from "web-common"
import { ButtonAdd, ButtonBase, IconBase, Toast } from "web-components"
import { ModalConfirmAdvanceMoney } from "../../components/advance-refund-money/modal-cofirm-advance-money/modal-cofirm-advance-money"
import { ModalAdvanceExpenseBillDetail } from "./modal-advance-expense-bill-detail/modal-advance-expense-bill-detail"
const { confirm } = Modal

export const FooterCreateAdvanceRefundMoney = observer(() => {
  const [t] = useTranslation('accountant', { keyPrefix: 'advance_refund_money' })
  const { openModalTransferMoney, setOpenModalTransferMoney, setItemUpdate, itemUpdate, setStep, step, onRefresh } = useManagementAdvanceMoneyContext()
  const { data, onValidate, onCreateAdvanceRefundMoney, clearData, handleUpdateStatus, handleCancelAdvanceRefundMoney, handleUpdateAdvanceRefundMoney } = useCreateAdvanceRefundMoneyContext()
  const { data: dataTransfer } = useCreateTransferWithdrawalMoneyContext()
  const [openModalConfirm, setOpenModalConfirm] = useState(false)
  const [openModalAdvanceDetail, setOpenModalAdvanceDetail] = useState(false)
  const onClose = () => {
    clearData()
  }

  const isDisableNextToStep3 = () => {
    return data?.approvals?.some(item => item.approval_status === INDIVIDUAL_APPROVAL_STATUS.INDIVIDUAL_APPROVAL_STATUS_NEW || item.approval_status === INDIVIDUAL_APPROVAL_STATUS.INDIVIDUAL_APPROVAL_STATUS_REJECTED)
  }

  const isDisableNextToStep4 = () => {
    if (isObject(data?.expense_sheet?.money_transfer)) return false;
    return true;
  }

  const handleClose = async () => {
    if (step === 1) {
      let rs;
      if (!onValidate()) return;
      showLoading()
      if (data.id) {
        rs = await handleUpdateAdvanceRefundMoney()
      } else {
        rs = await onCreateAdvanceRefundMoney();
      }
      if (rs.status) {
        clearData()
        onRefresh()
        Toast(rs.message || "", "success")
      } else {
        Toast(rs.message || "", "error")
      }
      hideLoading()
    }
  }

  const handleContinue = async () => {
    if (!onValidate()) return;

    showLoading();

    switch (step) {
      case 1:
        await handleStep1();
        break;
      case 2:
        await handleStep2();
        break;
      case 3:
        await handleStep3();
        break;
      default:
        break;
    }

    hideLoading();
  };

  const handleStep1 = async () => {
    if (data.id) {
      await handleUpdateExistingAdvanceRefundMoney();
    } else {
      await handleCreateNewAdvanceRefundMoney();
    }
  };

  const handleUpdateExistingAdvanceRefundMoney = async () => {
    const rs = await handleUpdateAdvanceRefundMoney();
    if (rs.status) {
      setItemUpdate({ ...rs.data.data, status: 2 });
      await Object.assign(data, { ...rs.data.data, status: 2 });
      setStep(2);
      Toast(rs.message || "", "success");
    } else {
      Toast(rs.message || "", "error");
    }
  };

  const handleCreateNewAdvanceRefundMoney = async () => {
    const rs = await onCreateAdvanceRefundMoney();
    if (rs?.data?.status) {
      setItemUpdate({ ...rs.data.data, status: 2 });
      await Object.assign(data, { ...rs.data.data, status: 2 });
      await handleUpdateAdvanceRefundMoney();
      setStep(2);
      Toast(rs.message || "", "success");
    } else {
      Toast(rs.message || "", "error");
    }
  };

  const handleStep2 = async () => {
    console.log("onLick here")
    if (isDisableNextToStep3()) {
      Toast(t("you_cannot_proceed_to_the_next_step_because_the_approval_request_has_not_been_received"), "error");
    } else {
      const resApi = await handleUpdateStatus(Number(data?.id), ADVANCE_REFUND_MONEY_STATUS.STATUS_EXPENSE);
      if (resApi.status) {
        setStep(3);
        setItemUpdate({ ...resApi.data.data, status: 3 });
        setOpenModalConfirm(true);
      } else {
        Toast(resApi.message || "", "error");
      }
    }
  };

  const handleStep3 = async () => {
    if (isDisableNextToStep4()) {
      Toast(t('please_make_a_transfer_to_complete_the_advance', "error"));
    } else {
      const resApi = await handleUpdateStatus(Number(data?.id), ADVANCE_REFUND_MONEY_STATUS.STATUS_FINISHED);
      if (resApi.status) {
        setStep(4);
        setOpenModalAdvanceDetail(true);
        setItemUpdate({ ...resApi.data.data, status: ADVANCE_REFUND_MONEY_STATUS.STATUS_FINISHED });
      } else {
        Toast(resApi.message || "", "error");
      }
    }
  };
  const onCancel = async () => {
    try {
      if (data?.id) {
        showLoading()
        const rs = await handleCancelAdvanceRefundMoney(Number(data?.id));
        if (rs.status) {
          onRefresh()
          Toast(rs.message || "", "success")
        } else {
          Toast(rs.message || "", "error")
        }
        hideLoading()
      }
      onClose()
    } catch (error) {
      console.log(error)
    }
  }

  const activeModateToClose = () => {
    confirm({
      title: t('warning'),
      content: t('cancel_bill_warnning'),
      okText: t('confirm'),
      onOk() {
        onCancel()
      },
      onCancel() {
        
      },
    })
  }
  const openModalAshToSave = () => {
    confirm({
      title: t('warning'),
      content: t('save_bill_recent_create'),
      okText: t('confirm'),
      onOk() {
        handleClose()
      },
      onCancel() {
        onClose()
      },
    })
  }


  const activeModalToclose = () => {
    if (step == 1) {
      openModalAshToSave()
    }
    if (step && step > 1) {
      onClose()
    }
  }

  return (
    <>
      <div className='w-full flex flex-row space-x-2 justify-end px-3 py-2 border-y border-gray-100 items-center '>
        {step !== 4 && <>
          <ButtonBase
            size='xs' label={t("close")!}
            template='ActionBgNone'
            onClick={async () => {
              // await handleClose()
              // await onCreate()
              activeModalToclose()
            }}
          />
          <ButtonAdd
            menus={[
              {
                key: "1",
                icon: <IconBase color={Colors.red[300]} icon='delete-outline' size={'14px'} />,
                label: <span className="text-red-300">{t("cancel")!}</span>,
                onClick: () => activeModateToClose()
              }
            ]}
            className="rounded-sm"
            iconLeft={"arrowright"}
            label={t("next")!}
            template='ActionBlue'
            onClick={() => { handleContinue() }}
          />
        </>
        }
        {step === 4 && <ButtonBase
          className="rounded-sm"
          iconLeft={"complete"}
          label={t("complete")!}
          template='ActionBlue'
          onClick={() => {
            onClose()
            onRefresh()
          }}
          size="small"
        />}
      </div>
      {openModalConfirm &&
        <ModalConfirmAdvanceMoney
          openModal={openModalConfirm}
          setOpen={setOpenModalConfirm}
          data={data}
          dataTransfer={dataTransfer}
          onClickSave={() => {
            setOpenModalTransferMoney(true)
            setOpenModalConfirm(false)
          }}
        />}
      {openModalTransferMoney &&
        <ModalTransferAdvanceMoney
          openModal={openModalTransferMoney}
          setOpen={setOpenModalTransferMoney}
        />}
      {openModalAdvanceDetail && <ModalAdvanceExpenseBillDetail openModal={openModalAdvanceDetail} setOpen={setOpenModalAdvanceDetail} />}
    </>
  )
})
