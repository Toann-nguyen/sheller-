import { useSaleOrdersContext } from "core-modules"
import { SALE_APPROVAL_STATE_V3 } from "core-server"
import { observer } from "mobx-react"
import { useTranslation } from "react-i18next"

export const HeaderApproveSaleOrdersDetail = observer(() => {
  const [t] = useTranslation("order", { keyPrefix: "item_order" })

  const { itemView } = useSaleOrdersContext()

  const renderOrderStatus = () => {
    switch (itemView?.sale_approval_state) {
      case SALE_APPROVAL_STATE_V3.SALE_APPOVAL_STATE_WAIT_APPROVAL:
        return { label: t("waiting_response_status"), color: "text-orange-400" }
      case SALE_APPROVAL_STATE_V3.SALE_APPOVAL_STATE_APPROVED:
        return { label: t("accept_status"), color: "text-green-500" }
      case SALE_APPROVAL_STATE_V3.SALE_APPOVAL_STATE_REJECTED:
        return { label: t("rejected"), color: "text-red-300" }
      case SALE_APPROVAL_STATE_V3.SALE_APPOVAL_STATE_CANCELED:
        return { label: t("rollbacked"), color: "text-gray-500" }
      default:
        return { label: t("rollbacked"), color: "text-red-300" }
    }
  }

  return (
    <div className="h-12 w-full text-gray-900 flex items-center justify-between px-3">
      <span className="text-lg font-medium">{t('order_detail')} #{itemView?.code} <span className={`${renderOrderStatus()?.color} font-medium`}>({renderOrderStatus()?.label})</span></span>
    </div>
  )
})
