import { CURRENCY_MONEY } from "core-assets";
import { currencyFormat } from "core-common";
import { ExpenditureBillModel } from "core-model";
import { useSaleOrdersContext } from "core-modules";
import { observer } from "mobx-react";
import moment from "moment";
import { useState } from "react";
import { useTranslation } from "react-i18next";

export const TabExpenditureBillOrderDetail = observer(() => {
  const [t] = useTranslation('order', { keyPrefix: 'order_detail' })
  const { itemView } = useSaleOrdersContext()
  const [dataExpenditureBill, setDataExpenditureBill] = useState<ExpenditureBillModel[]>([])
  const [isFetching, setIsFetching] = useState(false)

  // const getDataExpenditureBillByOrderId = async () => {
  //   let params = {
  //     order_id: itemView?.id
  //   }

  //   await setIsFetching(true)
  //   try {
  //     await AccountingAPI.listExpenseSheets(params)
  //       .then((res) => {
  //         if (res.Status) {
  //           setDataExpenditureBill(res.Data.data)
  //         }
  //       })
  //       .catch((error) => {
  //         console.error("Error: ", error)
  //       })

  //   } catch (error) {
  //     console.error("Error: ", error)
  //   } finally {
  //     await setIsFetching(false)
  //   }
  // }

  // useEffect(() => {
  //   getDataExpenditureBillByOrderId()
  // }, [itemView?.id])


  return (
    <div className="w-full min-h-[140px] h-full">
      {(itemView?.expense && itemView?.expense?.length > 0) && itemView?.expense?.map((item, index) => {
        return (
          <div>
            <div key={index} className="h-[76px] px-3 py-2 flex items-center justify-between gap-3 text-lmd text-gray-700 border-b border-gray-100">
              <div className="flex flex-col gap-1 items-start">
                <span className="text-gray-900 font-medium">#{item?.code}</span>
                <span className="text-lxs">{t("collection_day")}: {moment(item?.payment_at).format("DD/MM/YYYY")}</span>
                <span className="text-lxs">{item?.descriptions ? item.descriptions : t('no_information')}</span>
              </div>
              <div className="font-medium text-gray-900">
                {currencyFormat(Number(item?.amount))} {CURRENCY_MONEY.VND}
              </div>
            </div>
          </div>
        )
      })}
      {(itemView?.expense && itemView?.expense?.length === 0) &&
        <div className="h-[140px] w-full flex items-center justify-center text-lmd text-gray-500">
          {t('no_expenditure_bill_yet')}
        </div >
      }
      {/* {isFetching &&
        <div className="h-[140px] w-full flex items-center justify-center text-lmd text-gray-500">
          <Loading />
        </div>
      } */}

    </div>
  )
})
