import { CURRENCY_MONEY } from "core-assets";
import { currencyFormat } from "core-common";
import { observer } from "mobx-react";
import { useTranslation } from "react-i18next";
import { ImageView } from "web-components";

interface IProps {
  image_ids?: number;
  price?: number | string;
}

export const ItemShippingQuotes = observer(({ image_ids, price }: IProps) => {
  const [t] = useTranslation("order", { keyPrefix: "order_detail" })
  return (
    <div className="w-[118px] h-[65px] flex flex-col gap-1.5 items-center rounded-sm border border-gray-100">
      <ImageView id={image_ids} className="w-[114px] h-[35px] object-cover" />
      <span className="text-lmd text-gray-500">{`${currencyFormat(Number(price))} ${CURRENCY_MONEY.VND}`}</span>
    </div>
  )
})
