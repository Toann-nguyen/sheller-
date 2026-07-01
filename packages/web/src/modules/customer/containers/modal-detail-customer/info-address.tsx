import { CustomerModel } from "core-model";
import { observer } from "mobx-react";
import { useTranslation } from "react-i18next";
import { Colors } from "web-assets";
import { IconBase } from "web-components";
import { ListAddressPopupDetail } from "../../components/customers/detail-customer/popup-detail/list-address";
import { ListEmailPopupDetail } from "../../components/customers/detail-customer/popup-detail/list-email";
import { ListPhonePopupDetail } from "../../components/customers/detail-customer/popup-detail/list-phone";
interface IProps {
    customer?: CustomerModel;
}
export const InfoAddress = observer(({ customer }: IProps) => {
    const [t, i18n, ready] = useTranslation('contact', { keyPrefix: 'detail_contact' });
    return <div className="flex flex-col ">
        <div className=" px-3 pt-3 flex flex-col">
            <div className="flex flex-row items-center space-x-1">
                <IconBase icon="call-outline" size={16} color={Colors.gray[700]} />
                <span className="text-gray-700 font-medium">{t("mobile")}</span>
            </div>
            <ListPhonePopupDetail contact={customer} />
        </div>
        <div className=" px-3 pt-3 flex flex-col">
            <div className="flex flex-row items-center space-x-1">
                <IconBase icon="mail-outline" size={16} color={Colors.gray[700]} />
                <span className="text-gray-700 font-medium">{t("email")}</span>
            </div>
            <ListEmailPopupDetail contact={customer} />
        </div>
        <div className="flex flex-col">
            <div className="flex flex-row items-center space-x-1 px-3">
                <IconBase icon="location-outline" size={16} color={Colors.gray[700]} />
                <span className="text-gray-700 font-medium">{t("address")}</span>
            </div>
            <ListAddressPopupDetail contact={customer} />
        </div>
    </div>
})