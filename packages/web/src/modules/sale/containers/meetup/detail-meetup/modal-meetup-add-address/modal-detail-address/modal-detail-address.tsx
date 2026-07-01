import { useCreateAddressMeetup } from "core-modules"
import { observer } from "mobx-react"
import { useEffect, useState } from "react"
import { useTranslation } from "react-i18next"
import { MapContainer, Marker, Popup, TileLayer, useMap } from "react-leaflet"
import { ButtonBase } from "web-components"
import "./modal-detail-address.css"
interface IProps {
    onCloseModal: (value: boolean) => void
    mapCenter: any
}
export const ModalDetailAddress = observer(({ onCloseModal, mapCenter }: IProps) => {
    const [t, i18n, ready] = useTranslation("meet-up", { keyPrefix: "add_address" })
    const { data, address, setAddress } = useCreateAddressMeetup();
    const [mapReady, setMapReady] = useState(false);
    useEffect(() => {
        const timer = setTimeout(() => {
            setMapReady(true);
        }, 100);

        return () => clearTimeout(timer);
    }, []);

    return <div className=" ">
        <div className=" flex flex-col p-4 border-b">
            <span className=" text-llg font-medium">{t("edit_location")}</span>
            <span className=" text-gray-500">{data.address?.address}</span>
        </div>
        <div className=" p-4 pb-[56px] border-b">
            {mapReady && (<MapContainer
                className="w-full h-[404px]"
                center={[mapCenter.lat, mapCenter.lng]}
                zoom={15}
                scrollWheelZoom={true}>
                <TileLayer
                    url="http://{s}.tile.osm.org/{z}/{x}/{y}.png"
                />
                <MapWithMarker address={address} />
            </MapContainer>)}
        </div>
        <div className="flex flex-row justify-end  px-4 py-2.5 gap-x-2">
            <ButtonBase
                onClick={() => onCloseModal(false)}
                label={t("back")!} size="xs" />
            <ButtonBase
                onClick={() => onCloseModal(false)} iconLeft="save" template="ActionBlue" label={t("confirm")!} size="xs" />
        </div>
    </div>
})

const MapWithMarker = ({ address }) => {
    const [t, i18n, ready] = useTranslation("meet-up", { keyPrefix: "add_address" })
    const map = useMap();
    const moveToNewPosition = () => {
        if (map) {
            map.setView([address.geometry.location.lat, address.geometry.location.lng], map.getZoom());
        }
    };

    useEffect(() => {
        if (address)
            moveToNewPosition()
    }, [address])

    if (!address) return null;
    return (
        <Marker position={[address.geometry.location.lat, address.geometry.location.lng]}>
            <Popup>
                {/* {address?.formatted_address} */}
                <div className=" font-medium  text-red-300">{t("your_address_here")} </div>
            </Popup>
        </Marker>
    );
};