import { getColorFromId } from "core-common";
import { useCartMultiContext } from "core-modules";
import { observer } from "mobx-react";
import { useTranslation } from "react-i18next";
import { useNavigate } from "react-router-dom";
import { Colors } from "web-assets";
import { CreateOrderContact } from "./create-order-contact";
import { CreateOrderCustomer } from "./create-order-customer";

interface IProps {
}

export const OrderViewCart = observer((props: IProps) => {
    const { t, } = useTranslation("cart");
    const { itemView } = useCartMultiContext()
    const navigation = useNavigate();
    let link = '';
    if (itemView?.lead_id) {
        link = "/sale/contacts/" + itemView?.lead_id, "_blank";
    }
    if (itemView?.customer_id) {
        link = "/sale/customers/" + itemView?.customer_id, "_blank";
    }
    const onNavigate = () => {
        navigation(link);
    }
    return <div className="flex flex-col w-full h-full border-l overflow-auto"
    >
        {itemView &&
            <div className="p-3 flex items-center border-y space-x-2">
                <div
                    style={{ backgroundColor: getColorFromId(itemView.id!) }}
                    className="w-[56px] h-[56px] rounded-full border text-white flex-none justify-center items-center flex">
                    <span className="font-medium text-[36px]">{itemView.name?.charAt(0).toLocaleUpperCase()}</span>
                </div>
                <a href={link} onClick={(e) => {
                    onNavigate()
                    e.stopPropagation();
                }}>
                    <span
                        style={{ color: Colors.blue[600] }}
                        className="cursor-pointer text-lxl  font-medium">{itemView.name}</span>
                </a>
            </div>
        }
        {itemView?.lead_id &&
            <CreateOrderContact />
        }
        {itemView?.customer_id &&
            <CreateOrderCustomer />
        }
    </div>

})