import { observer } from "mobx-react";
import { useTranslation } from "react-i18next";
import { ListAddressPopupDetail } from "../../components/detail-contact/popup-detail/list-address";
interface IProps {
    onSelected?: (value: any) => void;
}
export const ListAddress = observer(({ onSelected }: IProps) => {
    const [t, i18n, ready] = useTranslation('contact', { keyPrefix: 'detail_contact' });
    return <div className="flex flex-col ">
        <ListAddressPopupDetail onSelected={onSelected} />
    </div>
})