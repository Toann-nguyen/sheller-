import { currencyFormat } from "core-common";
import { IOrderDebt, OrderAPI } from "core-server";
import { observer } from "mobx-react";
import { useEffect, useState } from "react";
import { useTranslation } from "react-i18next";
import { isObject } from "web-common";
import { Loading } from "web-components";

interface IProps {
  orderId?: Number | String;
}

export const DebtCustomerOrderDetail = observer(({ orderId }: IProps) => {
  const [t] = useTranslation("order", { keyPrefix: "order_detail" })
  const [dataDebt, setDataDebt] = useState<IOrderDebt>()
  const [isFetching, setFetching] = useState<boolean>(false);
  const getDebtOfOrder = async () => {
    await setFetching(true)
    await OrderAPI.getDebtOfOrder(orderId).then(res => {
      if (res.Status) {
        setDataDebt(res?.Data?.data)
      }
    }).catch(err => {
      console.log("err", err);
    })
    await setFetching(false)

  }

  useEffect(() => {
    if (orderId) {
      getDebtOfOrder();
    }
  }, [orderId])
  return (
    <div className="text-lmd text-gray-900">
      <div className="place-items-center grid grid-cols-7 border-x border-b rounded-sm">
        <div className="text-start w-full flex flex-col p-3">
          <span>{t("undue")}</span>
          <span className="text-lxs text-center">({t('day')})</span>
        </div>
        <span className="   border-r border-gray-100">0-30</span>
        <span className="   border-r border-gray-100">31-60</span>
        <span className="   border-r border-gray-100">61-90</span>
        <span className="   border-r border-gray-100">91-120</span>
        <span className="   border-r border-gray-100">121-150</span>
        <span className="   border-r border-gray-100">{"> 150"}</span>
      </div>
      {!isFetching && !dataDebt &&
        <div className="flex items-center justify-center h-[85px] border-x border-b border-gray-100 text-gray-500">
          <span> {t("no_information")}</span>
        </div>
      }
      {!isFetching && isObject(dataDebt) &&
        <div className=" grid grid-cols-7 p-3 border-x border-b rounded-sm">
          <span>{currencyFormat(Number(dataDebt?.totalDebt))}</span>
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
  )
})
