import { mdiLinkedin } from "@mdi/js";
import { Icon } from "@mdi/react";
import { CustomerModel } from "core-model";
import { CustomerAPI } from "core-server";
import { observer } from "mobx-react";
import { useReducer } from "react";
import { useTranslation } from "react-i18next";
import { Colors } from "web-assets";
import { IconBase, Toast } from "web-components";
interface IProps {
    customer?: CustomerModel;
}
export const SocialCustomer = observer(({ customer }: IProps) => {
    const [t, i18n, ready] = useTranslation('contact', { keyPrefix: 'detail_contact' });
    const [, forceUpdate] = useReducer(x => x + 1, 0)
    const updateContact = async () => {
        const res = await CustomerAPI.updateCustomer(customer!.id!, customer);
        if (res.Status) {
            Toast(res.Message, "success")
        } else {
            Toast(res.Message, "error")
        }
    }

    return <div className="flex flex-col space-y-2 p-3">
        <div className="flex flex-row space-x-2 w-full">
            <IconBase icon="facebook-outline" size={18} color={"#1976D2"} />
            <input
                value={customer?.acc_facebook_link}
                placeholder={t("enter_link_facebook")!}
                className="px-0 mx-0 text-gray-700 w-full focus:outline-none border-b border-gray-200"
                onChange={(e) => {
                    customer!.acc_facebook_link = e.target.value;
                    forceUpdate()
                }}
                onBlur={updateContact}
            />
        </div>
        <div className="flex flex-row space-x-2 w-full">
            <IconBase icon="zalo-outline" size={18} color={"#0180C7"} />
            <input
                value={customer?.acc_zalo_link}
                placeholder={t("enter_link_zalo")!}
                className="px-0 mx-0 text-gray-700 w-full focus:outline-none border-b border-gray-200"
                onChange={(e) => {
                    customer!.acc_zalo_link = e.target.value;
                    forceUpdate()
                }}
                onBlur={updateContact}
            />
        </div>
        <div className="flex flex-row space-x-2 items-center w-full">
            <Icon path={mdiLinkedin} size={"20px"} color={Colors.black} />
            <input
                value={customer?.acc_line_link}
                placeholder={t("enter_link_linkedin")!}
                className="px-0 mx-0 text-gray-700 w-full focus:outline-none border-b border-gray-200"
                onChange={(e) => {
                    customer!.acc_line_link = e.target.value;
                    forceUpdate()
                }}
                onBlur={updateContact}
            />
        </div>
    </div>
})