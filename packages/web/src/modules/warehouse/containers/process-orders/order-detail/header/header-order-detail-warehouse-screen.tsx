import { useProcessingDetailOrderV3Context } from "core-modules";
import { WAREHOUSE_PROCESSING_STATE } from "core-server";
import { observer } from "mobx-react";
import { useTranslation } from "react-i18next";
import { ListActionProcessingOrder } from "src/modules/order/components/processing/list-action-processing-order";
import { ButtonBase } from "web-components";
interface IProps {
  isShowTaskHeading?: boolean;
}

export const HeaderOrderDetailWarehouseScreen = observer(({ isShowTaskHeading }: IProps) => {
  const [t] = useTranslation("warehouse-process-order", { keyPrefix: "item_order" })
  const { data, setOpenModalConfirmReception } = useProcessingDetailOrderV3Context();

  const isWaitingState = () => {
    return data?.warehouse_processing_state === WAREHOUSE_PROCESSING_STATE.WAREHOUSE_PROCESSING_STATE_WAITING;
  }
  const renderOrderWarehouseProcessingState = () => {
    switch (data?.warehouse_processing_state) {
      case WAREHOUSE_PROCESSING_STATE.WAREHOUSE_PROCESSING_STATE_NEW:
        return { label: t("new"), color: "text-blue-600" }
      case WAREHOUSE_PROCESSING_STATE.WAREHOUSE_PROCESSING_STATE_WAITING:
        return { label: t("waiting_accept_status"), color: "text-orange-400" }
      case WAREHOUSE_PROCESSING_STATE.WAREHOUSE_PROCESSING_STATE_REJECTED:
        return { label: t("rejected"), color: "text-red-300" }
      case WAREHOUSE_PROCESSING_STATE.WAREHOUSE_PROCESSING_STATE_REVOKED:
        return { label: t("rollbacked"), color: "text-red-300" }
      case WAREHOUSE_PROCESSING_STATE.WAREHOUSE_PROCESSING_STATE_ACCEPTED:
        return { label: t("accept_status"), color: "text-green-500" }
      case WAREHOUSE_PROCESSING_STATE.WAREHOUSE_PROCESSING_STATE_DONE:
        return { label: t("done"), color: "text-green-500" }
      default:
        return { label: t(""), color: "" }
    }
  }


  const contentRight = () => {
    if (isShowTaskHeading && isWaitingState()) {
      return (
        <>
          {<ListActionProcessingOrder taskInfo={data?.task_info} isWarehouse={true} />}
          <ButtonBase
            size="xs"
            template="ActionBlue"
            label={t("reception")!}
            onClick={() => setOpenModalConfirmReception(true)}
          />

        </>
      )
    }
    return <></>
  }

  return <div className="h-[48px] bg-white border-b border-gray-100 px-3 py-2 flex flex-row items-center justify-between sticky top-0 z-10">
    <span className="text-llg font-medium"> {t("order_detail")} #{data?.code && data?.code} <span className={`${renderOrderWarehouseProcessingState()?.color} font-medium`}>({renderOrderWarehouseProcessingState()?.label})</span> </span>
    <div className="flex flex-row gap-x-3 ">
      {contentRight()}
    </div>
  </div >
})
