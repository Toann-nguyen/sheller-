import { ShippingPartnerModel } from "core-model"
import { ShippingPartnerContext, ShippingPartnerProvider } from "core-modules"
import { observer } from "mobx-react"
import { FilterToolBar } from "./filter-tool-bar"
import { ListShippingPartnerItem } from "./list-shipping-partner"

interface Iprops {
    onSelectShipVendor?: (ship: ShippingPartnerModel) => void
}

export const ListShippingPartnerToExChange = observer(({ onSelectShipVendor }: Iprops) => {
    return (
        <ShippingPartnerProvider>
            <>
                <FilterToolBar />
                <ListShippingPartnerItem context={ShippingPartnerContext} onSelectShipVendor={onSelectShipVendor} />
            </>
        </ShippingPartnerProvider>
    )
})