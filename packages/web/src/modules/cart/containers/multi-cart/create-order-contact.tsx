import { ContactDetailProvider, useCartMultiContext } from "core-modules";
import { observer } from "mobx-react";
import { useTranslation } from "react-i18next";
import { CreateOrderTab } from "src/modules/sale/containers/care-contact/create-orders/create-order-tab";

interface IProps {
}

export const CreateOrderContact = observer((props: IProps) => {
    const { t, } = useTranslation("cart");
    const { itemView } = useCartMultiContext()

    return <ContactDetailProvider id={String(itemView?.lead_id)} type="CONTACT">
        <CreateOrderTab initType={"cart"} />
    </ContactDetailProvider>
})