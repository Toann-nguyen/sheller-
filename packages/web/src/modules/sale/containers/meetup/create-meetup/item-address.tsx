import { AddressType, TypeAddressMeetup } from "core-model";
import { useCreateMeetupContext } from "core-modules";
import { observer } from "mobx-react";
import { useTranslation } from "react-i18next";
import { IconBase } from "web-components";
interface IProps {
    item: AddressType
    setVisible: (value: boolean) => void;
    onCloseModal: (value: boolean) => void;

}

export const ItemAddress = observer(({ onCloseModal, setVisible, item }: IProps) => {
    const [t, i18n, ready] = useTranslation('meet-up', { keyPrefix: 'detail' });
    const { setItemUpdateAddress, data } = useCreateMeetupContext();
    const onUpdate = (item) => {
        if (!item.type) item.type = 1;
        setItemUpdateAddress(item)
        onCloseModal(false);
        setVisible(true)
    }
    const onSetAddress = async (item) => {
        data!.address_meetup = {
            address_name: item.address_name,
            address_type: item.type,
            address_specific: item.address,
            province: item.province,
            province_gso_id: item.province_gso_id,
            district: item.district,
            district_gso_id: item.district_gso_id,
            ward: item.ward,
            ward_gso_id: item.ward_gso_id,
            address: item.address,
            lat: item.lat,
            lng: item.lng
        };
        onCloseModal(false);
    }


    return <div className="group2 w-full p-3 border-b hover:shadow-md flex flex-row">
        <div className="w-1/2 flex-col flex gap-y-1">
            <span className=" text-llg font-medium"> {item.address_name}</span>
            <span>{item.address}</span>
            <span>{item.ward}, {item.district}, {item.province}</span>
        </div>
        <div className='self-center border rounded-full mt-2 text-gray-500 justify-center items-center px-2 py-1'>
            <IconBase icon='company-outline' size={16} color={"currentColor"} />
            <span className=''>
                {item.type === TypeAddressMeetup.COFFEE_RESTAURANT && t("coffee_restaurant")}
                {!item.type && t("coffee_restaurant")}
                {item.type === TypeAddressMeetup.OTHER && t("other")}
                {item.type === TypeAddressMeetup.HOME && t("home")}
                {item.type === TypeAddressMeetup.OFFICE && t("office")}
            </span>
        </div>

        <div className=' justify-end w-1/4 gap-x-4 self-center group2-hover:visible group2-focus-within:visible invisible flex flex-row gap-y-2.5'>
            <button
                onClick={() => { onSetAddress(item) }}
                className='  hover:bg-blue-600 hover:text-white rounded text-blue-600 py-1 px-3 border border-blue-600'>{t("meet_here")}</button>
            <button
                onClick={() => { onUpdate(item) }}
                className=' text-blue-400 text-end'>{t("update")}</button>
        </div>
    </div>
})