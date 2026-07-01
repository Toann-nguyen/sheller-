import { TYPE_CONTACT_SELECT } from "core-model";
import { observer } from "mobx-react";
import { useTranslation } from "react-i18next";
import { Colors } from "web-assets";
import { IconBase } from "web-components";
import { ListEmailPopupDetail } from "../../components/detail-contact/popup-detail/list-email";
import { ListPhonePopupDetail } from "../../components/detail-contact/popup-detail/list-phone";
interface IProps {
    onSelected?: (value: any, type?: TYPE_CONTACT_SELECT) => void;
}
export const InfoEmailPhone = observer(({ onSelected }: IProps) => {
    const [t, i18n, ready] = useTranslation('contact', { keyPrefix: 'detail_contact' });
    return <div className="flex flex-col ">
        <div className=" flex flex-col">
            <div className="py-3 flex flex-row items-center space-x-1 px-4 border-b">
                <IconBase icon="call-outline" size={20} color={Colors.gray[700]} />
                <span className="text-gray-900 text-llg font-medium">{t("mobile")}</span>
            </div>
            <ListPhonePopupDetail onSelected={onSelected} />
        </div>
        <div className=" flex flex-col border-t">
            <div className="py-3 flex flex-row items-center space-x-1 px-4 border-b">
                <IconBase icon="mail-outline" size={20} color={Colors.gray[700]} />
                <span className="text-gray-900 text-llg font-medium">{t("email")}</span>
            </div>
            <ListEmailPopupDetail />
        </div>
    </div>
})