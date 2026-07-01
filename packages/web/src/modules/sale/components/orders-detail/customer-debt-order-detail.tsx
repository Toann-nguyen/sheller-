import { currencyFormat } from "core-common";
import { IOrderDebt, OrderAPI } from "core-server";
import { observer } from "mobx-react";
import { useEffect, useState } from "react";
import { useTranslation } from "react-i18next";
import { isObject } from "web-common";
import { Loading } from "web-components";
import { LabelOrderDetail } from "./label-order-detail";

interface IProps {
  orderId?: Number | String;
}

export const CustomerDebtOrderDetail = observer(({ orderId }: IProps) => {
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
    <div className="">
      <LabelOrderDetail icon="debt-outline" label="customer_debt" />
      <div className="p-3">
        <div className="place-items-center  grid grid-cols-7 p-3 border rounded-sm">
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
