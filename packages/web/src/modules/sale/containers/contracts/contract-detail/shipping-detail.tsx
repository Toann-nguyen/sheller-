import { ShippingPartnerModel, TypeAddress } from "core-model";
import { useContractDetailsContext } from "core-modules";
import { ShippingAPI } from "core-server";
import { observer } from "mobx-react";
import { useMemo, useRef, useState } from "react";
import { useTranslation } from "react-i18next";
import { Colors } from "web-assets";
import { IconBase, ImageView } from "web-components";
import { currencyFormat } from "../../../../../../../core/src/based/common/util";

export const ShipingDetail = observer(() => {
    const data = useContractDetailsContext()
    const shippingAddressRef = useRef<any>()
    const [t, i18n, ready] = useTranslation('contracts');
    const [listShipPartner, setListShipPartner] = useState<ShippingPartnerModel[]>([])
    const [fetching, onFeatching] = useState<boolean>(false);

    useMemo(async () => {
        let res = await ShippingAPI.listShipping({
            page_size: 100,
            is_active: "1"
        });
        if (res.Status) {
            setListShipPartner(res.Data.data)
        }
    }, [])


    return (
        <>
            {data.shipping_vendors &&
                <div className="w-full flex flex-col py-4 px-3 space-y-4">
                    <div className="flex flex-col space-y-2">
                        <div className='font-medium'>
                            <span>{t("shipping_partner")} ({t("expected_cost")})</span>
                        </div>
                        <div className="flex flex-row space-x-2">
                            <ImageView
                                className="w-[150px] h-[64px] border border-gray-100"
                                id={listShipPartner.find(x => x.business_code === data.shipping_vendors?.ship_vendor_code)?.image_ids?.[0] || ""}
                            />
                            <div className="flex flex-col space-y-1">
                                <div className="flex flex-row space-x-1">
                                    <span>{t("shipping_fee")}:</span>
                                    <span>{currencyFormat(data.shipping_vendors?.shipping_fee)} {data.currency_code}</span>
                                    <span>{data.shipping_vendors?.shipping_fee_in_separate_bill ? `(${t("seperate_shipping_invoice")})` : ""}</span>
                                </div>
                                <div className="flex flex-row space-x-1">
                                    <span>{t("buyer_bearing_fee")}:</span>
                                    <span>{data.shipping_vendors?.shipping_fee_for_buyer + " " + "%"}</span>
                                    <span>{(Number(data.shipping_vendors?.shipping_fee_for_buyer) * Number(data.shipping_vendors?.shipping_fee) / 100) + " " + data.currency_code}</span>
                                </div>
                                <div className="flex flex-row space-x-1">
                                    <span>{t("seller_bearing_fee")}:</span>
                                    <span>{data.shipping_vendors?.shipping_fee_for_seller + " " + "%"}</span>
                                    <span>{(Number(data.shipping_vendors?.shipping_fee_for_seller) * Number(data.shipping_vendors?.shipping_fee) / 100) + " " + data.currency_code}</span>
                                </div>
                            </div>
                        </div>
                    </div>
                    <div className="flex flex-col space-y-2">
                        <span className="font-medium">{t('shipping_address')}:</span>
                        <div className="flex flex-col space-y-1">
                            <div className="flex flex-row bg-gray-50 p-3">
                                <div
                                    className="w-full flex flex-col  ">
                                    <span className="font-medium mb-1">{data.shipping_vendors?.shipping_address?.phone_number} - {data.shipping_vendors?.shipping_address?.name}</span>
                                    <span>{data.shipping_vendors?.shipping_address?.address}</span>
                                    <span>{data.shipping_vendors?.shipping_address?.ward}, {data.shipping_vendors?.shipping_address?.district}, {data.shipping_vendors?.shipping_address?.province}</span>
                                    <div className="mt-1">
                                        <button className="flex flex-row space-x-2 border py-1 px-2 rounded-lg bg-white items-center">
                                            <IconBase icon="company-outline" size={14} color={Colors.gray[500]} />
                                            <span className="text-gray-500">{data.shipping_vendors?.shipping_address?.type == TypeAddress.HOME ? t("home") : t("office")}</span>
                                        </button>
                                    </div>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            }

        </>
    )
})