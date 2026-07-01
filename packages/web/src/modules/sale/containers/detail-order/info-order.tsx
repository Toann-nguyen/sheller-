import { CURRENCY_MONEY } from "core-assets";
import { currencyFormat } from "core-common";
import { ORDER_TYPE } from "core-model";
import { useProcessingDetailOrderV3Context } from "core-modules";
import { observer } from "mobx-react";
import moment from "moment";
import { useTranslation } from "react-i18next";
import { IconBase } from "web-components";

export const InfoOrder = observer(() => {
    const [t] = useTranslation("order", { keyPrefix: "order_detail" })
    const { data, viewType } = useProcessingDetailOrderV3Context();

    return <div className="rounded-sm border w-full border-gray-100">

        <div className="h-[44px] p-3 flex flex-row items-center space-x-2 text-gray-900">
            <IconBase icon="bill-outline" size={20} color="currentColor" />
            <span className="text-llg font-medium">{t("order_information")}</span>
        </div>
        <div className="px-3 pb-3 space-y-2 text-md text-gray-700 ">
            {/* <div className="flex flex-row">
                <span className=" min-w-[180px]"> {t("price_policy")} </span>
                <span className=" flex-1">{t("price_policy")} </span>
            </div>
            */}
            <div className="flex flex-row gap-4">
                <span className=" min-w-[180px]"> {t("sale_point")} </span>
                <span className="flex-1">
                    {data?.is_pos_order ? <span><span className="font-medium">{data?.pos_info?.name}</span> - {`${data?.pos_info?.address}, ${data?.pos_info?.ward}, ${data?.pos_info?.district}, ${data?.pos_info?.province}`}</span> :
                        <span>{'Telesales/ Chat'}</span>}
                    { }
                </span>
            </div>
            <div className="flex flex-row gap-4">
                <span className=" min-w-[180px]"> {t("saler")} </span>
                <span className=" flex-1">{data?.created_by_name}</span>
            </div>
            <div className="flex flex-row gap-4">
                <span className=" min-w-[180px]"> {t("order_date")} </span>
                <span className=" flex-1">{moment(data?.created_at).format("DD/MM/YYYY")}</span>
            </div>
            <div className="flex flex-row gap-4">
                <span className=" min-w-[180px]"> {t("source")} </span>
                <div className="flex-1 space-x-2">
                    {data?.type?.find(x => x === ORDER_TYPE.TYPE_POS) &&
                        <span>POS</span>
                    }
                    {data?.type?.find(x => x === ORDER_TYPE.TYPE_TELESALES) &&
                        <span>Telesale</span>
                    }
                </div>
            </div>
            <div className="flex flex-row gap-4">
                <span className="min-w-[180px]"> {t("transport")} </span>
                <span className="flex-1">{data?.shipping_fee?.ship_vendor_rule?.policy_name ? data?.shipping_fee?.ship_vendor_rule?.policy_name : t('no_information')}</span>
            </div>
            <div className="flex flex-row gap-4">
                <span className="min-w-[180px]">{t('shipping_fee_paid_by_seller')}</span>
                <span className="flex-1">{currencyFormat(Number(data?.shipping_fee?.seller_fee || 0))} {CURRENCY_MONEY.VND}</span>
            </div>
            <div className="flex flex-row gap-4">
                <span className="min-w-[180px]">{t('shipping_fee_paid_by_buyer')}</span>
                <span className="flex-1">{currencyFormat(Number(data?.shipping_fee?.buyer_fee || 0))} {CURRENCY_MONEY.VND}</span>
            </div>
        </div>
    </div>
})
