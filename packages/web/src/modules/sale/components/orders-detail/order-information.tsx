import { useSaleOrdersContext } from "core-modules";
import { SALE_APPROVAL_STATE_V3, VIEW_ORDER_TYPE } from "core-server";
import { observer } from "mobx-react";
import { useState } from "react";
import { useTranslation } from "react-i18next";
import { LabelOrderDetail } from "src/modules/sale/components/orders-detail/label-order-detail";
import { ModalApproveOrder } from "src/modules/sale/components/orders-detail/modal-approve-order/modal-approve-order";
import { OrderInformationLeftContent } from "src/modules/sale/components/orders/order-detail/order-information-left-content";
import { OrderInformationRightContent } from "src/modules/sale/components/orders/order-detail/order-information-right-content";
import { IconBase } from "web-components";
import { VatSaleOrdersDetail } from "../orders/order-detail/vat-sale-orders-detail";
import { ApprovalListDropdown } from "./approval-list-dropdown";

export const OrderInformation = observer(() => {
  const [t] = useTranslation("order", { keyPrefix: "order_detail" })
  const { itemView, viewType, onRefresh, onViewLayout, onCancelOrder } = useSaleOrdersContext()
  const [isOpenModalRefuse, setOpenModalRefuse] = useState(false)

  const onConfirm = async () => {
    let res = await onCancelOrder(Number(itemView?.id))
    return res
  }
  const renderButtonCancelOrder = () => {
    if (itemView?.sale_approval_state === SALE_APPROVAL_STATE_V3.SALE_APPOVAL_STATE_CANCELED) {
      return <></>
    }
    return (
      <button
        onClick={() => setOpenModalRefuse(true)}
        className="flex items-center gap-2 text-gray-700 text-lmd hover:text-red-300"
      >
        <IconBase icon="close-outline" size={16} color={"currentColor"} />
        <span>{t('cancel_order')}</span>
      </button>
    )
  }

  //render order status cho phê duyệt đơn hàng
  const renderOrderStatus = () => {
    switch (itemView?.sale_approval_state) {
      case SALE_APPROVAL_STATE_V3.SALE_APPOVAL_STATE_WAIT_APPROVAL:
        return { label: t("waiting_approval"), color: "text-orange-400" }
      case SALE_APPROVAL_STATE_V3.SALE_APPOVAL_STATE_APPROVED:
        return { label: t("accept_status"), color: "text-green-500" }
      case SALE_APPROVAL_STATE_V3.SALE_APPOVAL_STATE_REJECTED:
        return { label: t("rejected"), color: "text-red-300" }
      case SALE_APPROVAL_STATE_V3.SALE_APPOVAL_STATE_CANCELED:
        return { label: t("cancel"), color: "text-gray-500" }
      default:
        return { label: t("revoked"), color: "text-red-300" }
    }
  }

  //render SubLabel cho phê duyệt đơn hàng
  const renderSubLabel = () => {
    return (
      <div className="flex items-center gap-1">
        <span className={`text-llg ${renderOrderStatus()?.color}`}>({renderOrderStatus()?.label})</span>
        <button
          onClick={() => window.open(`/sale/approve_orders/${itemView?.id}`, "_blank")}
          className="h-7 w-7 rounded-full hover:bg-gray-50 text-gray-700 hover:text-green-400 mb-0.5">
          <IconBase icon="opennewtab-outline" size={14} color={"currentColor"} />
        </button>
      </div>
    )
  }

  return (
    <>
      <div className=" text-gray-700">
        <LabelOrderDetail
          icon="infor-outline"
          label="order_information"
          subLabel={viewType === VIEW_ORDER_TYPE.APPROVE_ORDER && renderSubLabel()}
          rightContent={viewType === VIEW_ORDER_TYPE.SALE_ORDER ? <ApprovalListDropdown /> : renderButtonCancelOrder()}
        />
        <div className="w-full px-3 py-2.5">
          <div className="flex flex-row w-full ">
            <OrderInformationLeftContent data={itemView} />
            <OrderInformationRightContent data={itemView} viewType={viewType} />
          </div>
          <VatSaleOrdersDetail orderId={itemView?.id} />
        </div>

      </div>
      {isOpenModalRefuse &&
        <ModalApproveOrder
          setOpen={value => setOpenModalRefuse(value)}
          openModal={isOpenModalRefuse}
          label={t('label_cancel_order')}
          content={t('content_cancel_order', { order_code: itemView?.code })}
          onClickSave={() => onConfirm()}
          onRefresh={() => {
            onRefresh()
            onViewLayout(Number(itemView?.id))
          }}
        />
      }
    </>
  )
})
