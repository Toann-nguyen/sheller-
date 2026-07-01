import { currencyFormat } from "core-common"
import { useProcessingDetailOrderV3Context } from "core-modules"
import { IOrderDebt, OrderAPI } from "core-server"
import { observer } from "mobx-react"
import { useEffect, useState } from "react"
import { useTranslation } from "react-i18next"
import { isObject } from "web-common"
import { IconBase, Loading } from "web-components"

export const DebtOrderDetail = observer(() => {
  const [t] = useTranslation("order", { keyPrefix: "order_detail" })
  const { data } = useProcessingDetailOrderV3Context();
  const [dataDebt, setDataDebt] = useState<IOrderDebt>()
  const [isFetching, setFetching] = useState<boolean>(false);
  const getDebtOfOrder = async () => {
    await setFetching(true)
    if (data?.id) {
      await OrderAPI.getDebtOfOrder(data?.id).then(res => {
        if (res.Status) {
          setDataDebt(res?.Data?.data)
        }
      }).catch(err => {
        console.log("err", err);
      })
    }
    await setFetching(false)

  }

  useEffect(() => {
    getDebtOfOrder();
  }, [data?.id])

  return (
    <div className="mt-3 border rounded-sm border-gray-100">
      <div className="h-[44px] px-3 w-full flex flex-row justify-between">
        <div className="w-full flex items-center justify-between gap-3">
          <div className="flex flex-row space-x-2 text-gray-900">
            <IconBase icon="debt-outline" size={20} color="currentColor" />
            <span className="text-llg font-medium">{t("customer_debt")}</span>
          </div>
          <button
            className="text-blue-400">
            {t("transactions")}
          </button>
        </div>
      </div>
      <div className="px-3 pb-3">
        <div className="place-items-center  grid grid-cols-7 p-3 border rounded-sm border-gray-100">
          <span className="text-start w-full">{t("undue")}</span>
          <span>0-30 {t("date")}</span>
          <span>31-60 {t("date")}</span>
          <span>61-90 {t("date")}</span>
          <span>91-120 {t("date")}</span>
          <span>121-150 {t("date")}</span>
          <span> {">150"} {t("date")}</span>
        </div>

        {!isFetching && !dataDebt &&
          <div className="flex items-center justify-center h-[85px] border-x border-b border-gray-100 text-gray-500">
            <span> {t("no_information")}</span>
          </div>
        }
        {!isFetching && isObject(dataDebt) &&
          <div className=" grid grid-cols-7 p-3 border-x border-b rounded-sm">
            <span>{currencyFormat(Number(dataDebt?.debt0To30))}</span>
            <span className="text-center">{currencyFormat(Number(dataDebt?.debt0To30))}</span>
            <span className="text-center">{currencyFormat(Number(dataDebt?.debt31To60))}</span>
            <span className="text-center">{currencyFormat(Number(dataDebt?.debt61To90))}</span>
            <span className="text-center">{currencyFormat(Number(dataDebt?.debt91To120))}</span>
            <span className="text-center">{currencyFormat(Number(dataDebt?.debt121To150))}</span>
            <span className="text-center">{currencyFormat(Number(dataDebt?.debtOver150))}</span>
          </div>
        }

        {isFetching &&
          <div className=" flex items-center justify-center h-[85px] border-x border-b border-gray-100 text-gray-500">
            <Loading />
          </div>
        }
      </div>
    </div>
  )
})
