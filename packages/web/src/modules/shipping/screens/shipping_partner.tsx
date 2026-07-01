import { StatusSortShippingPartner } from "core-assets"
import { ShippingPartnerModel } from "core-model"
import { CreateShippingPartnerContextProvider, ShippingPartnerContext, ShippingPartnerContextType, ShippingPartnerProvider } from "core-modules"
import { observer } from "mobx-react"
import { useTranslation } from "react-i18next"
import { BaseList2 } from "src/based/containers/base-list-2"
import { IItemSort } from "web-container"
import { ItemShippingPartner } from "../components/shipping-partner/item-shipping-partner"
import { CreateShippingPartner } from "../containers/shipping-partner/create-shipping-partner"
import { FilterDefaultShippingPartner } from "../containers/shipping-partner/filter-default-shipping-partner"
import { HearderShippingPartner } from "../containers/shipping-partner/header-shipping-partner"

export const ShippingPartnerScreen = observer(() => {
    const [t, i18n, ready] = useTranslation("shipping", { keyPrefix: "_shipping_partner" })
    const dataSort: IItemSort[] = [
        {
            key: '-' + StatusSortShippingPartner.created_at,
            label: t('created_at_new') || ''
        },
        {
            key: '+' + StatusSortShippingPartner.created_at,
            label: t('created_at_old') || ''
        }
    ]
    return (
        <div className="w-full">
            <ShippingPartnerProvider>
                <CreateShippingPartnerContextProvider>
                    <BaseList2<ShippingPartnerModel, ShippingPartnerContextType>
                        filterDefault={<FilterDefaultShippingPartner />}
                        header={<HearderShippingPartner context={ShippingPartnerContext} />}
                        create={
                            <CreateShippingPartner context={ShippingPartnerContext} />
                        }
                        renderItem={(item, index) => <ItemShippingPartner key={index} item={item} context={ShippingPartnerContext} />}
                        context={ShippingPartnerContext}
                        label={t('title') || ''}
                        dataSort={dataSort}
                    />
                </CreateShippingPartnerContextProvider>
            </ShippingPartnerProvider>

        </div>
    )

})