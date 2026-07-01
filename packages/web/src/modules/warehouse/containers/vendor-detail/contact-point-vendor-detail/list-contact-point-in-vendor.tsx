import { ContactPointVendorContext, ContactPointVendorContextType, ContactPointVendorFilterType, ContactPointVendorProvider } from "core-modules";
import { observer } from "mobx-react";
import { useTranslation } from "react-i18next";
import { useParams } from "react-router-dom";
import { BaseList2 } from "src/based/containers/base-list-2";
import { ButtonAddNewContactPointVendor } from "../../../components/detail-vendor/contact-point-vendor-detail/button-add-new-contact-point-vendor";
import { EmptyListContactPointVendor } from "../../../components/detail-vendor/contact-point-vendor-detail/empty-list-contact-point-vendor";
import { HeaderListContactPointVendor } from "../../../components/detail-vendor/contact-point-vendor-detail/header-list-contact-point-vendor";
import { ItemListContactPointVendor } from "../../../components/detail-vendor/contact-point-vendor-detail/item-list-contact-point-vendor";

export const ListContactPointInVendor = observer(() => {
    const [t] = useTranslation('vendor', { keyPrefix: 'detail' });
    const { id } = useParams<{ id: string }>();
    return (
        <div className="w-full ">
            <ContactPointVendorProvider vendor_id={Number(id)}>
                <BaseList2<ContactPointVendorFilterType, ContactPointVendorContextType>
                    renderItem={(item, index) => <ItemListContactPointVendor item={item} index={index} context={ContactPointVendorContext} />}
                    context={ContactPointVendorContext}
                    label={t('contact_point')?.toLocaleLowerCase() || ''}
                    advanceHeader={<div></div>}
                    renderTitle={<HeaderListContactPointVendor context={ContactPointVendorContext} />}
                    renderEmpty={<EmptyListContactPointVendor context={ContactPointVendorContext} />}
                />
                <ButtonAddNewContactPointVendor context={ContactPointVendorContext} />
            </ContactPointVendorProvider>
        </div>
    )
})