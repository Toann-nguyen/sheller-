import { TypeAddressMeetup } from "core-model";
import { useProviderMeetupShowStartContext } from "core-modules";
import { observer } from "mobx-react";
import { useEffect, useState } from "react";
import { useTranslation } from "react-i18next";
import { MapContainer, Marker, Popup, TileLayer, useMap } from "react-leaflet";
import { IconBase } from "web-components";

export const AddressMeetupStart = observer(() => {
    const { data } = useProviderMeetupShowStartContext();
    const [defaultt, setDefault] = useState<boolean>(false)
    const [t, i18n, ready] = useTranslation('meet-up', { keyPrefix: 'detail' });


    return <div className=" mt-2.5 w-full bg-gray-50 p-3 flex flex-row justify-between">
        <div className=" flex flex-col gap-y-1">
            <div className=" flex flex-row gap-x-2 items-center">
                <span className=" font-medium">{data.address_meetup?.address_name}</span>
                {defaultt && <button
                    onClick={() => setDefault(false)}
                    className=" text-orange-400 border-orange-400 border px-2  rounded-full">{t("default")}</button>}
            </div>
            <span className=" pt-1">{data.address_meetup?.address_specific}</span>
            <span>{data.address_meetup?.ward}, {data.address_meetup?.district}, {data.address_meetup?.province}</span>
            {data.address_meetup!.address_type === TypeAddressMeetup.OFFICE &&
                <div className='self-start border rounded-full mt-2 text-gray-500 justify-center items-center px-2 py-1'>
                    <IconBase icon='company-outline' size={16} color={"currentColor"} />
                    <span className=''>{t("office")}</span>
                </div>}
            {data.address_meetup!.address_type === TypeAddressMeetup.HOME &&
                <div className='self-start border rounded-full mt-2 text-gray-500 justify-center items-center px-2 py-1'>
                    <IconBase icon='company-outline' size={16} color={"currentColor"} />
                    <span className=''>{t("home")}</span>
                </div>}
            {data.address_meetup!.address_type === TypeAddressMeetup.OTHER &&
                <div className='self-start border rounded-full mt-2 text-gray-500 justify-center items-center px-2 py-1'>
                    <IconBase icon='company-outline' size={16} color={"currentColor"} />
                    <span className=''>{t("other")}</span>
                </div>}
            {data.address_meetup!.address_type === TypeAddressMeetup.COFFEE_RESTAURANT &&
                <div className='self-start border rounded-full mt-2 text-gray-500 justify-center items-center px-2 py-1'>
                    <IconBase icon='company-outline' size={16} color={"currentColor"} />
                    <span className=''>{t("coffee_restaurant")}</span>
                </div>
            }
        </div>
        <div className=" h-[140px] bg-gray-400 w-[420px] ">
            <MapContainer
                className="w-full h-full"
                center={[+data.address_meetup?.lat! || 0, +data.address_meetup?.lng! || 0]}
                zoom={15}
                scrollWheelZoom={true}>
                <TileLayer
                    url="http://{s}.tile.osm.org/{z}/{x}/{y}.png"
                />
                <MapWithMarker address={data.address_meetup} />
            </MapContainer>
        </div>
    </div>
})
const MapWithMarker = ({ address }) => {
    const map = useMap();
    const moveToNewPosition = () => {
        if (map) {
            map.setView([+address.lat || 0, +address.lng || 0], map.getZoom()); // Change the view to the new position
        }
    };

    useEffect(() => {
        if (address)
            moveToNewPosition()
    }, [address])

    if (!address) return null;
    return (
        <Marker position={[+address.lat || 0, +address.lng || 0]}>
            <Popup>
                {address.address_specific}, {address.ward}, {address.district}, {address.province}
            </Popup>
        </Marker>
    );
};