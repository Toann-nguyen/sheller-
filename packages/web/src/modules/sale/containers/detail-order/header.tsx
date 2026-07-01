import { useCreateModalProcessOrderContext, useProcessingDetailOrderV3Context } from "core-modules";
import { SALE_APPROVAL_STATE_V3, STATE_PROCESSING_ORDER_ASSIGN } from "core-server";
import { observer } from "mobx-react";
import { useState } from "react";
import { useTranslation } from "react-i18next";
import { ListActionProcessingOrder } from "src/modules/order/components/processing/list-action-processing-order";
import { hideLoading, showLoading } from "web-common";
import { ButtonBase, Toast } from "web-components";
import { PrinterOrderModal } from "./printer-modal/printer-order-modal";

interface IProps {
  isShowTaskHeading?: boolean;
}

export const HeaderDetailOrder = observer(({ isShowTaskHeading }: IProps) => {
  const [t] = useTranslation("process_order", { keyPrefix: "item_order" })
  const { data, warehouseSelected, setWarehouseSelected, setOpenWarehouseProcessing, onHandOverOrder, getDetail } = useProcessingDetailOrderV3Context();
  const { dataOrder, updateActionOrder, clearData } = useCreateModalProcessOrderContext();
  const [isCloseModal, setIsCloseModal] = useState<boolean>(false)

  const renderOrderState = () => {
    switch (data?.state) {
      case STATE_PROCESSING_ORDER_ASSIGN.STATE_NEW:
        return { label: t("new"), color: "text-blue-600" }
      case STATE_PROCESSING_ORDER_ASSIGN.STATE_WAITING_RESPONSE:
        return { label: t("waiting_response_status"), color: "text-orange-400" }
      case STATE_PROCESSING_ORDER_ASSIGN.STATE_REJECTED:
        return { label: t("rejected"), color: "text-red-300" }
      case STATE_PROCESSING_ORDER_ASSIGN.STATE_REVOKED:
        return { label: t("rollbacked"), color: "text-red-300" }
      case STATE_PROCESSING_ORDER_ASSIGN.STATE_CANCELLED:
        return { label: t("cancel_status"), color: "text-gray-500" }
      case STATE_PROCESSING_ORDER_ASSIGN.STATE_ACCEPTED:
        return { label: t("accept_status"), color: "text-green-500" }
      default:
        return { label: t("waiting_response_status"), color: "text-orange-400" }
    }
  }

  const onUpdateAction = async () => {
    if (!warehouseSelected) {
      return
    };
    try {
      let res;
      res = await updateActionOrder(data?.id!, data?.pay_type!)
      if (res?.status) {
        await handleHandOver()
      } else {
        Toast(res.message, 'error');
      }
    }
    catch (error) {
      console.log(error)
    }
  }

  const handleUpdateTasks = async () => {
    try {
      showLoading()
      let res;
      res = await updateActionOrder(data?.id!, data?.pay_type!)
      if (res?.status) {
        Toast(res.message, 'success')
      } else {
        Toast(res.message, 'error');
      }
    }
    catch (error) {
      console.log(error)
    }
    finally {
      hideLoading()
    }
  }

  const handleHandOver = async () => {
    showLoading()
    let res = await onHandOverOrder([data?.id!], warehouseSelected?.warehouse_id!);
    if (res.status) {
      Toast(res.message || "", 'success');
      setWarehouseSelected(undefined);
    } else {
      Toast(res.message || "", 'error');
    }
    await getDetail()
    hideLoading()
  }

  const isShowProcessWarehouse = () => {
    if (data?.state === STATE_PROCESSING_ORDER_ASSIGN.STATE_NEW) {
      if (Boolean(data?.approval_configs?.order_need_approval)) {
        if (data?.sale_approval_state === SALE_APPROVAL_STATE_V3.SALE_APPOVAL_STATE_APPROVED) {
          return true;
        } else {
          return false
        }
      } else {
        return true
      }
    }
    return true
  }

  const ButtonUpdateTasks = () => {
    return (
      <ButtonBase
        template="ActionBlue"
        label={t('update_task') || ''}
        className="flex items-center justify-center h-[38px]"
        size="small"
        onClick={() => handleUpdateTasks()}
      />
    )
  }

  const contentRightProcessingOrder = () => {
    if (isShowTaskHeading && (data?.state === STATE_PROCESSING_ORDER_ASSIGN.STATE_NEW ||
      data?.state === STATE_PROCESSING_ORDER_ASSIGN.STATE_REJECTED ||
      data?.state === STATE_PROCESSING_ORDER_ASSIGN.STATE_REVOKED)) {
      return (
        <>
          {<ListActionProcessingOrder taskInfo={data?.task_info} />}
          {warehouseSelected &&
            <ButtonBase
              size="xs"
              template="ActionBlue"
              label={t("handed_over_for_processing")!}
              onClick={() => onUpdateAction()}
            />
          }
          {!warehouseSelected &&
            <>
              {isShowProcessWarehouse() ? <ButtonBase
                size="xs"
                template="ActionBlue"
                label={t("choose_processing_warehouse")!}
                iconLeft="storehouse-outline"
                onClick={() => setOpenWarehouseProcessing(true)}
              /> : <ButtonBase
                template="ActionBlue"
                label={t('update_task') || ''}
                size="xs"
                onClick={() => handleUpdateTasks()}
              />}

            </>
          }
        </>
      )
    } else {
      return <ButtonBase
        onClick={() => setIsCloseModal(true)}
        size="xs"
        template="ActionBlueOutline"
        iconLeft="printer-outline"
        label={t("printer_order")!} />
    }
  }

  return <div className="h-[48px] bg-white border-b border-gray-100 px-3 py-2 flex flex-row items-center justify-between sticky top-0 z-10">
    <span className="text-llg font-medium"> {t("order_detail")} #{data?.code && data?.code} <span className={`${renderOrderState()?.color} font-medium`}>({renderOrderState()?.label})</span> </span>
    <div className="flex flex-row gap-x-3 ">

      {contentRightProcessingOrder()}

    </div>
    {<PrinterOrderModal isOpen={isCloseModal} onCloseModal={setIsCloseModal} data={data} />}
  </div >
})
