import { CreateSetupShippingFeeContextProvider, SetupShippingFeeContext, SetupShippingFeeProvider } from "core-modules"
import { observer } from "mobx-react"
import { useTranslation } from "react-i18next"
import { FilterDefaultShippingFee } from "../containers/setup-shipping-fee/filter-shipping-fee"
import { HearderShippingFee } from "../containers/setup-shipping-fee/header-shipping-fee"
import { ListScrollShippingPolicy } from "../containers/setup-shipping-fee/list-scroll-shipping-policy"


export const SetupShippingFee = observer(() => {
    const [t, i18n, ready] = useTranslation("shipping", { keyPrefix: "setup_shipping_fee" })
    // label={t('region') || ''}

    return (
        <div className="relative w-full h-full flex flex-col overflow-y-auto">
            <SetupShippingFeeProvider>
                <CreateSetupShippingFeeContextProvider>
                    <HearderShippingFee context={SetupShippingFeeContext} />
                    <FilterDefaultShippingFee />
                    <ListScrollShippingPolicy context={SetupShippingFeeContext} />
                </CreateSetupShippingFeeContextProvider>
            </SetupShippingFeeProvider>

        </div>
    )

})