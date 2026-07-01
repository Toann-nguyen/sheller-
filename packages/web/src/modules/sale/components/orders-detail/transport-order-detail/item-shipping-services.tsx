import { CURRENCY_MONEY } from "core-assets";
import { currencyFormat } from "core-common";
import { observer } from "mobx-react";
import { useTranslation } from "react-i18next";
import { ImageView } from "web-components";

interface IProps {
  label?: string;
  logo?: string;
  price?: string | number;
  image_id?: number
}

export const ItemShippingServices = observer(({ label, logo, price, image_id }: IProps) => {
  const [t] = useTranslation("order", { keyPrefix: "order_detail" })
  return (
    <div className="flex flex-row gap-2 items-center text-lmd">
      <ImageView id={image_id} className="w-[108px] h-9 object-cover  border border-gray-100" />
      <div className="flex flex-col gap-1">
        <span className="text-gray-900 font-medium">{label}</span>
        <span className="text-gray-700">{`${t('transport_fee')}: ${currencyFormat(Number(price))} ${CURRENCY_MONEY.VND}`}</span>
      </div>
    </div>
  )
})
