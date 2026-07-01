import { observer } from "mobx-react";
import { useTranslation } from "react-i18next";

export const EmptyWarehouseHandlingCoordination = observer(() => {
  const [t] = useTranslation("order", { keyPrefix: "order_detail" })
  return (
    <div className="h-[68px] flex items-center justify-center text-lmd text-gray-500">
      {t('pos_orders')}
    </div>
  )
})
