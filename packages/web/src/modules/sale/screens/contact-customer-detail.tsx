import { ContactDetailProvider } from "core-modules";
import { observer } from "mobx-react";
import { useParams } from "react-router-dom";
import { ContactCustomerDetailContainer } from "../containers/detail-contact/detail-contact-customer-container";

export const ContactCustomerDetailScreen = observer(() => {
    let param = useParams();

    const renderType = () => {
        const url = window.location.href;
        if (url.includes('contacts')) {
            return 'CONTACT';
        } else if (url.includes('customer_list')) {
            return 'CUSTOMER';
        }
        return undefined;
    }

    return (
        <ContactDetailProvider id={String(param.id)} type={renderType()}>
            <ContactCustomerDetailContainer />
        </ContactDetailProvider>
    );
})
