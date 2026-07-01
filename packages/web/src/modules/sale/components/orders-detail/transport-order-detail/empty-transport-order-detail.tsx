import { observer } from "mobx-react";
import { useTranslation } from "react-i18next";

interface IProps {
  heightContent?: number;
  label: string
}

export const EmptyTransportOrderDetail = observer(({ heightContent, label }: IProps) => {
  const [t] = useTranslation("order", { keyPrefix: "order_detail" })
  return (
    <div style={{height: heightContent}} className={` text-lmd text-gray-500 flex items-center justify-center`}>
      {label}
    </div>
  )
})
