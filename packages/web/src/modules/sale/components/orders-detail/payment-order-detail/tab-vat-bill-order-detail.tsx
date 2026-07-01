import { useSaleOrdersContext } from "core-modules"
import { observer } from "mobx-react"
import { useTranslation } from "react-i18next"
import { EmptyPaymentOrderDetail } from "src/modules/sale/components/orders-detail/payment-order-detail/empty-payment-order-detail"

export const TabVatBillOrderDetail = observer(() => {
  const [t] = useTranslation('order', { keyPrefix: 'order_detail' })
  const { itemView } = useSaleOrdersContext()

  return (
    <>
      {/* {itemView?.tax_address ? <div className="p-3 h-[140px]">
        <div className="h-[56px] px-3 bg-gray-50 w-full flex items-center justify-between text-lmd text-gray-700 rounded-sm">
          <div className="flex flex-col gap-1 ">
            <span className="font-medium">{itemView?.tax_address?.business_name} - {itemView?.tax_address?.tax_code}</span>
            <span className="text-gray-500 line-clamp-1">{itemView?.tax_address?.address}, {itemView?.tax_address?.ward}, {itemView?.tax_address?.district}, {itemView?.tax_address?.province}</span>
          </div>
          <div className="min-w-[150px] text-end flex-none">{t('not_yet_released')}</div>
        </div>
      </div> : <EmptyPaymentOrderDetail label={t('orders_without_vat_invoice')} />} */}
      <EmptyPaymentOrderDetail label={t('orders_without_vat_invoice')} />
    </>
  )
})
