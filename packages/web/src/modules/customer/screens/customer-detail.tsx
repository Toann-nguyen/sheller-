import { ContactDetailProvider } from "core-modules";
import { observer } from "mobx-react";
import { useParams } from "react-router-dom";
import { CustomerDetailContainer } from "../containers/customer-detail/customer-detail-container";

export const CustomerDetailScreen = observer(() => {
    let param = useParams();

    return (
        <ContactDetailProvider id={String(param?.id)} type="CUSTOMER">
            <CustomerDetailContainer />
        </ContactDetailProvider>
    );
})
