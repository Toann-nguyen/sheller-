import { CURRENCY_MONEY } from "core-assets";
import { currencyFormat } from "core-common";
import { useSaleOrdersContext } from "core-modules";
import { observer } from "mobx-react";
import moment from "moment";
import { useTranslation } from "react-i18next";

export const TabRevenueBillOrderDetail = observer(() => {
  const [t] = useTranslation('order', { keyPrefix: 'order_detail' })
  const { viewType, itemView } = useSaleOrdersContext();
  return (
    <>
      <div className="w-full min-h-[140px] h-full">
        {itemView?.income && itemView?.income.length > 0 ? itemView?.income?.map((item, index) => {
          return (
            <>
              <div key={index} className="h-[76px] px-3 py-2 flex items-center justify-between gap-3 text-lmd text-gray-700 border-b border-gray-100">
                <div className="flex flex-col gap-1 items-start">
                  <span className="text-gray-900 font-medium">#{item?.code}</span>
                  <span className="text-lxs">{t('collection_day')}: {moment(item?.payment_at).format("DD/MM/YYYY")}</span>
                  <span className="text-lxs">{item?.descriptions ? item.descriptions : t('no_information')}</span>
                </div>
                <div className="font-medium text-gray-900">
                  {currencyFormat(Number(item?.amount))} {CURRENCY_MONEY.VND}
                </div>
              </div>
            </>
          )
        }) :
          <div className="h-[140px] w-full flex flex-col items-center justify-center text-lmd text-gray-500 ">
            <span>{t('no_receipt_yet')}</span>
          </div >
        }
      </div>
    </>
  )
})
