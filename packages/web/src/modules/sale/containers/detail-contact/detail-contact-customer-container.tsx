import { observer } from "mobx-react";
import { ContactCustomerDetailContent } from "./detail-contact-customer-content";
import { ContactCustomerDetailInformation } from "./detail-contact-customer-information";

export const ContactCustomerDetailContainer = observer(() => {

    return (
        <div className="flex flex-row w-full h-full">
            <ContactCustomerDetailInformation />
            <ContactCustomerDetailContent />
        </div>
    );
})
