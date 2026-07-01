import { CURRENCY_MONEY } from "core-assets";
import { currencyFormat } from "core-common";
import { useProcessingDetailOrderV3Context } from "core-modules";
import { dataPeoplePaymentShipping } from "core-server";
import { observer } from "mobx-react";
import { useTranslation } from "react-i18next";
import { IconBase, ImageView } from "web-components";

export const InfoTransport = observer(() => {
    const [t, i18n, ready] = useTranslation("order", { keyPrefix: "order_detail" });
    const { data, loading } = useProcessingDetailOrderV3Context();

    const renderPayer = () => {
        let result = dataPeoplePaymentShipping?.find(it => it?.id == data?.shipping_fee_pay_type)
        return result?.name || 'no_information'
    }

    return <div className="mt-3 w-full border rounded-sm">
        <div className="h-[44px] px-3 flex flex-row items-center space-x-2 text-gray-900">
            <IconBase icon="product-outline" size={20} />
            <span className="text-llg font-medium">{t("transport")}</span>
        </div>
        {/* <div className=" text-gray-500 w-full p-3 flex items-end justify-center ">
            {t("not_info_transport")}
        </div> */}
        <div className="pb-3 flex flex-row w-full text-lmd text-gray-700 ">
            <div className="w-1/3 px-3 flex flex-col gap-2 border-r border-gray-100">
                <span className="text-gray-900 font-medium">{t('shipping_partner')}</span>
                {data?.shipping_fee?.ship_vendor_id ? <ImageView id={data?.shipping_fee?.ship_vendor_image_id} className="w-[118px] h-[39px] object-cover p-0.5 border border-gray-100 rounded-sm" /> : <span>{t('no_information')}</span>}

                <span>{t('shipping_fee')}: {currencyFormat(Number(data?.shipping_fee?.total_fee)) || 0} {CURRENCY_MONEY.VND}</span>
                <span>{t(renderPayer())}</span>
            </div>
            <div className="w-2/3 flex flex-col text-lmd text-gray-700 gap-2">
                <span className="px-3  text-gray-900 font-medium">{t('transport_status')}</span>
                <div className="flex flex-row items-start">
                    <div className="flex items-center gap-2 px-3">
                        <div className="h-5 w-5 rounded-full border border-gray-100 flex items-center justify-center text-gray-500">
                            <IconBase icon="bill-outline" size={12} color="currentColor" />
                        </div>
                        <span>{t('no_information')}</span>
                    </div>
                    {/* <div className="px-3 flex flex-col gap-1 text-md">
                        <span>Đặt hàng thành công</span>
                        <span>Đơn hàng đã được đặt</span>
                    </div> */}
                </div>
            </div>
        </div>
    </div>
})
