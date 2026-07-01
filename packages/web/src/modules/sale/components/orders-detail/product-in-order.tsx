import { CURRENCY_MONEY } from "core-assets";
import { currencyFormat } from "core-common";
import { IOrderDetailV3 } from "core-server";
import { observer } from "mobx-react";
import { useTranslation } from "react-i18next";
import { ItemProductInOrder } from "src/modules/sale/components/orders-detail/item-product-in-order";
import { LabelOrderDetail } from "src/modules/sale/components/orders-detail/label-order-detail";

interface IProps {
  data?: IOrderDetailV3;
}

export const ProductInOrder = observer(({ data }: IProps) => {
  const [t] = useTranslation("order", { keyPrefix: "order_detail" })
  return (
    <div className="w-full text-gray-700">
      <LabelOrderDetail icon="product-outline" label="product_in_order" />
      <div className="w-full flex item-center bg-gray-50 font-medium text-lmd">
        <div className="min-w-[271px] w-full px-3 py-2.5">{t('product')}</div>
        <div className="min-w-[101px] w-[20%] flex-none px-3 py-2.5 text-center">{t('unit')}</div>
        <div className="min-w-[68px] w-[5%] flex-none px-3 py-2.5 text-center">{t('quantity_short')}</div>
        <div className="min-w-[119px] w-[15%] flex-none px-3 py-2.5 text-end">{t('unit_price')}</div>
        <div className="min-w-[119px] w-[15%] flex-none px-3 py-2.5 text-end">{t('amount')}</div>
      </div>
      {data?.sales_order_items?.map(item => (
        <ItemProductInOrder item={item} />
      ))}
      <div className="flex flex-col gap-1 px-3 py-2.5">
        <div className="flex items-center justify-between">
          <span>{t('discount_order')}</span>
          <span>{currencyFormat(Number(data?.discount_amount))} {CURRENCY_MONEY.VND}</span>
        </div>
        <div className="flex items-center justify-between text-llg font-medium">
          <span>{t('total')}</span>
          <span>{currencyFormat(Number(data?.value_total))} {CURRENCY_MONEY.VND}</span>
        </div>
      </div>
    </div>
  )
})
