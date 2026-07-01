import { CURRENCY_MONEY } from "core-assets";
import { currencyFormat } from "core-common";
import { ORDER_TYPE } from "core-model";
import { dataPeoplePaymentShipping, IOrderDetailV3 } from "core-server";
import { observer } from "mobx-react";
import { useTranslation } from "react-i18next";
import { LabelOrderDetail } from "src/modules/sale/components/orders-detail/label-order-detail";
import { DepositMoneyOrderDetail } from "src/modules/sale/components/orders-detail/payment-order-detail/deposit-money-order-detail";
import { PaymentPlanTabOrderDetail } from "src/modules/sale/components/orders-detail/payment-order-detail/payment-plan-tab-order-detail";

interface IProps {
  data?: IOrderDetailV3;
}

export const PaymentOrderDetail = observer(({ data }: IProps) => {
  const [t] = useTranslation("order", { keyPrefix: "order_detail" })

  const renderPayer = () => {
    let result = dataPeoplePaymentShipping?.find(it => it?.id == data?.shipping_fee_pay_type)
    return result?.name || 'no_information'
  }

  return (
    <div className="w-full text-gray-700">
      <LabelOrderDetail icon="paymentmethod-outline" label="payment" />
      <div className="flex flex-col gap-2 text-lmd text-gray-900 px-3 py-2.5 border-b border-gray-100">
        {/* <div className="flex items-center gap-1">
          <span className="text-gray-700">
            {t('current_shipping_status')}:
          </span>
          <span className="font-medium">
            Không yêu cầu
          </span>
        </div> */}
        <div className="flex items-center gap-1 justify-between">
          <span>{t('total_order_value')}</span>
          <span>{currencyFormat(Number(data?.grand_total)) || 0} {CURRENCY_MONEY.VND}</span>
        </div>
        <div className="flex items-center gap-1 justify-between">
          <span>{t('total_tax_payable')}</span>
          <span>{currencyFormat(Number(data?.tax_total)) || 0} {CURRENCY_MONEY.VND}</span>
        </div>
        <div className="flex flex-col pb-2.5 border-b border-gray-100 gap-1">
          <div className="flex items-center gap-1 justify-between ">
            {data?.type?.includes(ORDER_TYPE.TYPE_POS) && <span>{t('transportation_costs')}</span>}
            {!data?.type?.includes(ORDER_TYPE.TYPE_POS) && <span>{t('transportation_costs')} ({t(renderPayer())})</span>}
            <span>{currencyFormat(Number(data?.shipping_fee?.total_fee)) || 0} {CURRENCY_MONEY.VND}</span>
          </div>
          {data?.shipping_fee?.buyer_fee && <div className="text-red-300">
            {t("warning_shipping_fee")}
          </div>}
        </div>
        <div className="flex items-center gap-1 justify-between text-llg text-gray-700 font-medium">
          <span>{t('total')}</span>
          <span>{currencyFormat(Number(data?.value_total))} {CURRENCY_MONEY.VND}</span>
        </div>
      </div>
      <DepositMoneyOrderDetail />
      <PaymentPlanTabOrderDetail />
    </div>
  )
})
