import { SHIPPING_INTERGRATE, ShippingPartnerModel } from "core-model";
import { useManagementShippingQuotesContext } from "core-modules";
import { ShippingAPI, ShippingPartnerExtend } from "core-server";
import { observer } from "mobx-react";
import { useMemo, useState } from "react";
import { useTranslation } from "react-i18next";
import { useNavigate } from "react-router-dom";
import { EmtyShippingPartner } from "src/modules/shipping/components/shipping-quotes/quoting-action-component/emty-shipping-partner";
import { ShipPartnerAutomaticItem } from "src/modules/shipping/components/shipping-quotes/quoting-action-component/item-to-handle-quoting/column-partner";
import { Loading } from "web-components";
import { ModalNotiFyWarning, ModalProgress } from "web-container";

type ShippingVendorCase = "emty" | "has_many"

export const QoutingActionScreen = observer(() => {
    const [t, i18n, ready] = useTranslation('shipping', { keyPrefix: "shipping_process_and_quoting" });
    const { dataShippingQuotes } = useManagementShippingQuotesContext()
    const [isOpentModal, onOpentModal] = useState(false)
    const [dataPartner, setDataPartner] = useState<ShippingPartnerModel[]>([])
    const [shippVendorCase, setShippingVendorCase] = useState<ShippingVendorCase>()
    const [isOpenProgress, setOpenProgress] = useState(false)
    const [isFetching, onFeatching] = useState(false)
    const navigate = useNavigate();

    const onConfirmToNavigate = () => {
        onOpentModal(false)
        navigate("/shipping/shipping_partner")
    }
    const onLoadingQuote = async () => {
        onOpentModal(false)
        setOpenProgress(true)
    }

    const onRejectLoadingPrice = () => {
        onOpentModal(false)
    }

    const handleShowShipVendor = (data: ShippingPartnerModel[]) => {
        let checkHasIntergratedPartner = data.find(el => el.is_integrated == SHIPPING_INTERGRATE.ALREADY_INTERGRATED)
        if (checkHasIntergratedPartner) {
            // setShippingVendorCase("has_many")
            // onOpentModal(true)
            dataShippingQuotes.shippingPartnerIntergrated = data.map(el => {
                let newSippingPartner = Object.assign(new ShippingPartnerExtend(), el)
                return newSippingPartner
            })
        }
        if (!checkHasIntergratedPartner) {
            dataShippingQuotes.shippingPartnerIntergrated = data.map(el => {
                let newSippingPartner = Object.assign(new ShippingPartnerExtend(), el)
                return newSippingPartner
            })
            setShippingVendorCase("emty")
            onOpentModal(true)
        }
    }

    useMemo(async () => {
        if (dataShippingQuotes?.shippingPartnerIntergrated.length > 0) {
            return
        }
        onFeatching(true)
        let res = await ShippingAPI.listShipping({
            page_size: 100,
        });
        if (res.Status) {
            handleShowShipVendor(res.Data.data)
        }
        onFeatching(false)
    }, [])

    return (
        <div className="flex-1 h-full flex-col flex ">
            <div className="flex w-full h-full flex-row">
                {dataShippingQuotes?.shippingPartnerIntergrated.length == 0 && !isFetching && <EmtyShippingPartner />}

                {!isFetching && dataShippingQuotes?.shippingPartnerIntergrated?.map((partner, index) => (
                    <div className="flex-1  h-full " key={partner.id}>
                        <ShipPartnerAutomaticItem partner={partner} index={index} />
                    </div>
                ))
                }

                {isFetching &&
                    <div className="flex w-full h-full flex-col items-center justify-center sticky top-0">
                        <Loading />
                    </div>
                }
            </div>
            {shippVendorCase == "emty" && <ModalNotiFyWarning
                icon="warning"
                onCloseModal={onOpentModal}
                isOpenModal={isOpentModal}
                onCancel={() => { onOpentModal(false) }}
                onConfirm={() => { onConfirmToNavigate() }}
                message={t("emtty_intergrate")}
            />}
            {shippVendorCase == "has_many" && <ModalNotiFyWarning
                icon="warning"
                onCloseModal={onOpentModal}
                isOpenModal={isOpentModal}
                onCancel={() => { onRejectLoadingPrice() }}
                onConfirm={() => { onLoadingQuote() }}
                message={t("call_shipping_partner_price")}
            />}
            <ModalProgress
                speed={5}
                title={t("notification")}
                lableAnouce={t("calling_quote")}
                isOpen={isOpenProgress}
                onOpentModal={setOpenProgress}
            />
        </div >
    )
})
