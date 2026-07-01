import { CURRENCY_MONEY } from "core-assets";
import { currencyFormat } from "core-common";
import { IOrderDetailV3 } from "core-server";
import { observer } from "mobx-react";
import { useTranslation } from "react-i18next";
import { Colors } from "web-assets";
import { IconBase, ImageView, ListEmpty } from "web-components";

interface IProps {
  order: IOrderDetailV3;
}

export const ShippingVendorTabOrder = observer(({ order }: IProps) => {
  const [t] = useTranslation("process_order", { keyPrefix: "modal_action_process" })
  // let shipVendor = order.shipping_vendor;
  // let people_pay_shipping = dataPeoplePaymentShipping.find(x => x.id === order.shipping_fee_pay_type);
  // let shipping_fee_buyer_pay_type = datFeeShippingFor.find(x => x.id === order.shipping_fee_buyer_pay_type)

  return (
    <>
      {order?.shipping_fee?.ship_vendor_id ? <div className="p-3 flex flex-row gap-3 w-full text-lmd text-gray-700">
        <div className="flex flex-col gap-3 w-1/2 flex-none">
          <span className="font-medium">{t('shipping_vendor')}</span>
          <div className="flex flex-row items-center gap-2">
            <ImageView id={order?.shipping_fee?.ship_vendor_image_id} className="w-[91px] h-[39px] object-contain rounded-[1px] border border-gray-200" />
            <span className="font-medium">{"lds"}</span>
          </div>
        </div>
        <div className="flex flex-col gap-3 w-1/2">
          <span className="font-medium">{t('shipping_fee_pay')}</span>
          <div className="w-full flex flex-row items-center justify-between">
            <span>{t('shipping_fee')}:</span>
            <span className="font-medium">{currencyFormat(Number(order?.shipping_fee?.total_fee))} {CURRENCY_MONEY.VND}</span>
          </div>
          <div className="w-full flex flex-row items-center justify-between">
            <span>{t('user_pay_fee_shipping')}:</span>
            <span className="font-medium">{''}</span>
          </div>
          <div className="w-full flex flex-row items-center justify-between">
            <span>{t('payment_method_shipping')}:</span>
            <span className="font-medium">{'no_information'}</span>
          </div>
        </div>

      </div> :
        <ListEmpty
          icon={<IconBase icon="delivery-outline" size={60} color={Colors.gray[300]} />}
          title={t('no_shipping')}
        />
      }
    </>
  )
})
