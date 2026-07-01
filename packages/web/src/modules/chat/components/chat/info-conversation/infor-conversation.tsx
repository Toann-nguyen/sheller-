import { ContactDetailProvider } from "core-modules";
import { observer } from "mobx-react";
import { useManagerChatContext } from "src/context/chat/manager-chat-context";
import { InfoContact } from "./info-contact";
import { InfoPeople } from "./info-people";

interface IProps {
}
export const InforConversation = observer(({ }: IProps) => {
    const { data } = useManagerChatContext();
    if (!data?.detailConversation?.lead_id && !data?.detailConversation?.customer_id)
        return <InfoPeople />
    if (data?.detailConversation?.lead_id)
        return <ContactDetailProvider
            id={String(data?.detailConversation?.lead_id)}
            type="CONTACT"
        >
            <InfoContact />
        </ContactDetailProvider>
    if (data?.detailConversation?.customer_id)
        return <ContactDetailProvider
            id={String(data?.detailConversation?.customer_id)}
            type="CUSTOMER"
        >
            {/* <InfoCustomer /> */}
            <InfoContact />
        </ContactDetailProvider>
    return null;
})