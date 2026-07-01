import { ContactDetailProvider, useCartMultiContext } from "core-modules";
import { observer } from "mobx-react";
import { useTranslation } from "react-i18next";
import { CreateOrderTab } from "src/modules/sale/containers/care-contact/create-orders/create-order-tab";

interface IProps {
}

export const CreateOrderCustomer = observer((props: IProps) => {
    const { t, } = useTranslation("cart");
    const { itemView } = useCartMultiContext()

    return <ContactDetailProvider id={String(itemView?.customer_id)} type={"CUSTOMER"}>
        <CreateOrderTab initType={"cart"} />
    </ContactDetailProvider>
})