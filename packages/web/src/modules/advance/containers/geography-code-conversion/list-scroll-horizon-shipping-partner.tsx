import { useGeographyCodeOcnvertionContext } from "core-modules";
import { ShippingAPI } from "core-server";
import { observer } from "mobx-react";
import { useMemo, useState } from "react";
import { Loading } from "web-components";
import { ShippingPartnerColumn } from "../../components/geography-code-conversion/shipping-partner-column";

export const ListScrollShippingPartner = observer(() => {
    const [isFetching, onFeatching] = useState(false)
    const { data, fetching } = useGeographyCodeOcnvertionContext()

    useMemo(async () => {
        if (data?.shipping_partner?.length > 0) {
            return
        }
        onFeatching(true)
        let res = await ShippingAPI.listShipping({
            page_size: 100,
            is_active: 1
        });
        if (res.Status) {
            data.shipping_partner = res.Data.data
        }
        onFeatching(false)
    }, [fetching])

    return (
        <div className="flex flex-row w-full h-full">
            {!isFetching && data?.shipping_partner?.map((partner, index) => (
                <ShippingPartnerColumn partner={partner} index={index} key={index} />
            ))}
            {isFetching &&
                <div className="flex w-full h-full flex-col items-center justify-center">
                    <Loading />
                </div>
            }
        </div>
    )
})