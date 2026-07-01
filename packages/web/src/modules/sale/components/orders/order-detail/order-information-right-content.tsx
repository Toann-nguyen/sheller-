import { CURRENCY_MONEY } from "core-assets";
import { currencyFormat } from "core-common";
import { ORDER_TYPE } from "core-model";
import { IOrderDetailV3, VIEW_ORDER_TYPE } from "core-server";
import { observer } from "mobx-react";
import moment from "moment";
import { useTranslation } from "react-i18next";
import { CardApproveOrder } from "src/modules/sale/components/orders/order-detail/card-approve-order";

interface IProps {
  data?: IOrderDetailV3;
  viewType?: VIEW_ORDER_TYPE
}
export const OrderInformationRightContent = observer(({ data, viewType }: IProps) => {
  const [t] = useTranslation("order", { keyPrefix: "order_detail" })
  return (
    <div className="w-[400px] flex-none">
      <div className="flex flex-col w-full gap-3">
        {viewType === VIEW_ORDER_TYPE.APPROVE_ORDER && <CardApproveOrder data={data} />}
        <div className="flex flex-col p-3 border border-gray-100 text-lmd text-gray-700 gap-3">
          <div className="flex items-start gap-6">
            <span className="min-w-[180px] flex-none">{t('sale_point')}</span>
            <span className="line-clamp-3">
              {
                data?.type?.includes(ORDER_TYPE.TYPE_POS) ? <span>{data?.pos_info?.name} - {data?.pos_info?.address}, {data?.pos_info?.ward}, {data?.pos_info?.district}, {data?.pos_info?.province} </span>
                  :
                  `Telesale/ Chat`
              }
            </span>
          </div>
          <div className="flex items-start gap-6">
            <span className="min-w-[180px] flex-none">{t('saler')}</span>
            <span className="line-clamp-2">{data?.created_by_name}</span>
          </div>
          <div className="flex items-center gap-6">
            <span className="min-w-[180px] flex-none">{t('order_date')}</span>
            <span>{moment(data?.created_at).format('HH:mm DD/MM/YYYY')}</span>
          </div>
          <div className="flex items-center gap-6">
            <span className="min-w-[180px] flex-none">{t('source')}</span>
            {data?.type?.find(x => x === ORDER_TYPE.TYPE_COD) &&
              <span>COD</span>
            }
            {data?.type?.find(x => x === ORDER_TYPE.TYPE_POS) &&
              <span>POS</span>
            }

            {data?.type?.find(x => x === ORDER_TYPE.TYPE_TELESALES) &&
              <span>Telesale</span>
            }
          </div>
          <div className="flex items-start gap-6">
            <span className="min-w-[180px] flex-none">{t('transport')}</span>
            {data?.type?.includes(ORDER_TYPE.TYPE_TELESALES) && <span className="line-clamp-2">{data?.shipping_fee?.ship_vendor_rule ? data?.shipping_fee?.ship_vendor_rule?.policy_name : t("there_is_no_shipping_policy")}</span>}
            {data?.type?.includes(ORDER_TYPE.TYPE_POS) && <span className="line-clamp-2">{t("pick_up_at_the_counter")}</span>}
          </div>
          <div className="flex items-start gap-6">
            <span className="min-w-[180px] flex-none">{t('shipping_fee_paid_by_seller')}</span>
            <span>{data?.shipping_fee?.seller_fee ? `${currencyFormat(Number(data?.shipping_fee?.seller_fee))} ${CURRENCY_MONEY.VND}` : '0 VNĐ'}</span>
          </div>
          <div className="flex flex-col space-y-2">
            <div className="flex items-start gap-6">
              <span className="min-w-[180px] flex-none"> {t('shipping_fee_paid_by_buyer')}</span>
              <span>{data?.shipping_fee?.buyer_fee ? ` ${currencyFormat(Number(data?.shipping_fee?.buyer_fee))} ${CURRENCY_MONEY.VND}` : '0 VNĐ'}</span>
            </div>
          </div>

          {viewType && viewType === VIEW_ORDER_TYPE.APPROVE_ORDER &&
            <>
              <div className="flex items-start gap-6">
                <span className="min-w-[180px] flex-none">{t('approver')}</span>
                <span>{data?.approved_info?.approved_by_name || '---'}</span>
              </div>
              <div className="flex items-start gap-6">
                <span className="min-w-[180px] flex-none">{t('time')}</span>
                <span>{moment(data?.approved_info?.approved_at)?.format("HH:mm DD/MM/YYYY") || '---'}</span>
              </div>
            </>
          }
        </div>
      </div>
    </div>

  )
})
