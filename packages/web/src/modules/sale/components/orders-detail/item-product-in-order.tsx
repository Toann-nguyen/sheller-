import { CURRENCY_MONEY } from "core-assets";
import { currencyFormat } from "core-common";
import { ISaleOrderItem } from "core-server";
import { observer } from "mobx-react";
import { useTranslation } from "react-i18next";
import { ImageView } from "web-components";

interface IProps {
  item: ISaleOrderItem;
}

export const ItemProductInOrder = observer(({ item }: IProps) => {
  const [t] = useTranslation("order", { keyPrefix: "order_detail" })

  const renderTax = (rateTax = 0, quantity = 0, price = 0) => {
    return (rateTax * (quantity * price)) / 100;
  }
  return (
    <div className="flex flex-col border-b border-gray-100 text-lmd">
      <div className="w-full flex items-center border-b border-dashed border-gray-100">
        <div className="min-w-[271px] w-full flex items-center gap-2 px-3 py-2.5">
          <ImageView src="" id={item?.image_ids?.[0]} className="w-[56px] h-[56px] object-cover" />
          <div className="flex flex-col gap-1">
            <span className="font-medium text-black">{item?.name}</span>
            <span>SKU: {item?.sku}</span>
            <span>Barcode: {item?.barcode}</span>
          </div>
        </div>
        {item?.quantity && item?.quantity?.map(it => (
          <>
            <div className="min-w-[101px] w-[20%] flex-none px-3 py-2.5 text-center">{it.counting_unit_name}</div>
            <div className="min-w-[68px] w-[5%] flex-none px-3 py-2.5 text-center">{it.qty_ordered}</div>
            <div className="min-w-[119px] w-[15%] flex-none px-3 py-2.5 text-end">{currencyFormat(Number(it.price))} {CURRENCY_MONEY.VND}</div>
            <div className="min-w-[119px] w-[15%] flex-none px-3 py-2.5 text-end">{currencyFormat(Number(it.price ?? 0) * (it.qty_ordered ?? 0))} {CURRENCY_MONEY.VND}</div>
          </>
        ))}
      </div>
      <div className="w-full flex flex-col gap-2 py-2.5">
        {item?.taxes && item?.taxes?.length > 0 ?
          item?.taxes?.map(it => {
            return (
              <div key={it?.id} className="w-full flex flex-col gap-2 px-3">
                <div className="flex items-center justify-between">
                  <span>{t('tax_vat')} ({it?.rate}%)</span>
                  <span>{currencyFormat(renderTax(it?.rate, item?.quantity?.[0].qty_ordered, item?.quantity?.[0].price))} {CURRENCY_MONEY.VND}</span>
                </div>
              </div>
            )
          })
          : <div className="flex items-center justify-between px-3">
            <span>{t('tax_vat')}</span>
            <span>0 {CURRENCY_MONEY.VND}</span>
          </div>
        }
        <div className="flex items-center justify-between px-3">
          <span>{t('discount')}</span>
          <span>{currencyFormat(Number(item?.discount))} {CURRENCY_MONEY.VND}</span>
        </div>
      </div>
    </div>
  )
})
