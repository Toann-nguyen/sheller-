import { observer } from "mobx-react"

export const EmptyPaymentOrderDetail = observer(({ label }) => {
  return (
    <div className="h-[140px] w-full flex items-center justify-center text-lmd text-gray-500">
      {label}
    </div>
  )
})
