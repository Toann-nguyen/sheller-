
import { useGeographyCodeOcnvertionContext } from "core-modules";
import { ShippingPartnerWithAdministativeUnit } from "core-server";
import { observer } from "mobx-react";
import { useTranslation } from "react-i18next";
import { ImageView } from "web-components";
import { InputCell } from "./input-cell";

interface Iprops {
    partner: ShippingPartnerWithAdministativeUnit
    index: number
}

export const ShippingPartnerColumn = observer(({ partner, index }: Iprops) => {
    const [t, i18n, ready] = useTranslation('geography-code-conversion');
    const {
        data,
    } = useGeographyCodeOcnvertionContext()

    return (
        <div className="flex flex-col flex-1">
            <div className="min-w-[120px] h-[40px] flex flex-row justify-center items-center border-r border-b px-2 border-gray-100 hover:bg-blue-50">
                {partner?.image_ids && partner?.image_ids.length > 0 ?
                    <ImageView id={partner.image_ids[0]} className="aspect-[3/1] h-[30px]" />
                    :
                    <img className="aspect-[3/1] h-[30px] border object-cover"
                        src="/images/logo.png"
                    />
                }
            </div>
            {data.dataActiveView && data.dataActiveView?.map((el, index) =>
                <InputCell key={Math.random()} item={el} shippingPartner={partner} />
            )}
        </div>
    )
})