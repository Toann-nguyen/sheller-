import { Modal } from "antd";
import { useCreateAddressMeetup } from "core-modules";
import { GoongMapAPI, SystemAPI } from "core-server";
import 'leaflet-routing-machine/dist/leaflet-routing-machine.css';
import "leaflet/dist/leaflet.css";
import { observer } from "mobx-react";
import React, { useEffect, useReducer, useState } from "react";
import { useTranslation } from "react-i18next";
import { MapContainer, Marker, Popup, TileLayer, useMap } from 'react-leaflet';
import { InputEditing } from "web-components";
import { SelectCityDistrictWard } from "web-container";
import { ModalDetailAddress } from "./modal-detail-address/modal-detail-address";

export const AddTypeHome = observer(() => {
    const [t, i18n, ready] = useTranslation('meet-up', { keyPrefix: 'add_address' });
    const { data, address, setAddress } = useCreateAddressMeetup();
    const [, forceUpdate] = useReducer(x => x + 1, 0);
    const dataRef = React.useRef<any>([]);
    const inputRef = React.useRef<any>();
    const [openDetailModal, setOpenDetailModal] = useState(false)
    // const [mapCenter, setMapCenter] = useState({
    //     lat: 20.9963684, // Example latitude
    //     lng: 105.8407079, // Example longitude

    // });
    const [mapReady, setMapReady] = useState(false);
    useEffect(() => {
        const timer = setTimeout(() => {
            setMapReady(true);
        }, 100);

        return () => clearTimeout(timer);
    }, []);
    const getPlace = (e) => {
        if (!e.target.value) {
            dataRef.current = [];
            data!.address!.address = undefined;
            forceUpdate();
            return;
        }
        // searchPlaces(e.target.value);
        data!.address!.address = e.target.value
        dataRef.current = [];
        GoongMapAPI.autoComplate(data!.address!.address, "21.013715429594125,%20105.79829597455202").then((res) => {
            dataRef.current = res.Data.predictions.slice(0, 5);
            forceUpdate();
        })
    }
    const onSelectAddress = (value) => {
        GoongMapAPI.place(value.place_id).then((res) => {
            inputRef.current!.value = res.Data.result.name;
            if (res.Status) {
                SystemAPI.provinces({ query: res.Data.result.compound.province }).then((resProvince) => {
                    if (resProvince.Status && resProvince.Data.data.length > 0) {
                        SystemAPI.listDistricts({ province_gso_id: resProvince.Data.data[0].gso_id, query: res.Data.result.compound.district }).then((resDistrict) => {
                            if (resDistrict.Status && resDistrict.Data.data.length > 0) {
                                SystemAPI.listWards({ query: res.Data.result.compound.commune, district_gso_id: resDistrict.Data.data[0].gso_id }).then((resWard) => {
                                    if (resWard.Status && resWard.Data.data.length > 0) {
                                        data!.address!.province = resProvince.Data.data[0];
                                        data!.address!.district = resDistrict.Data.data[0];
                                        data!.address!.ward = resWard.Data.data[0];
                                        data!.address!.address = res.Data.result.name;
                                    }
                                })
                            }
                        })
                    }
                })
            }
            setAddress(res.Data.result);
            data.location = res.Data.result?.geometry?.location
            dataRef.current = [];
            forceUpdate();

        })
    }


    return <div className=" space-y-3 py-4">
        <div className="flex flex-row space-x-2 items-center">
            <span className="w-[70px] text-right">{t("name")}:</span>
            <InputEditing
                placeholder={t('name_placeholder')!}
                onChange={(value) => data!.name = value}
                value={data.name}
            />
        </div>
        {data.error_name && <span className="ml-[70px] text-lxs text-red-400">{t("err_name")}</span>}
        <div className="flex flex-row space-x-2 items-center">
            <span className="w-[70px] text-right">{t("note")}:</span>
            <InputEditing
                placeholder={t('note_placeholder')!}
                onChange={(value) => data!.note = value}
                value={data.note}
            />
        </div>
        <div className="flex flex-row space-x-2 items-center">
            <span className="w-[70px] text-right">{t("address")}:</span>
            <SelectCityDistrictWard
                placeholder={t("enter_address")!}
                onSelect={(province, district, ward) => {
                    data.address!.district = district
                    data.address!.province = province
                    data.address!.ward = ward;
                    forceUpdate();
                }}
                provinceProps={data.address?.province}
                districtProps={data.address?.district}
                wardProps={data.address?.ward}
                displayValue={data.address?.province ? `${data.address?.province?.name} - ${data.address?.district?.name} - ${data.address?.ward?.name}` : undefined}
            />
        </div>
        {data.error_address && <span className="ml-[70px] text-lxs text-red-400">{t("err_address")}</span>}
        <div className="flex flex-row space-x-2 items-center">
            <span className="w-[70px] text-right">{t("full_address")}:</span>
            <input
                placeholder={t("enter_full_address") || ""}
                ref={inputRef}
                value={data.address?.address}
                onChange={getPlace}
                autoComplete="off"
                className={`focus:outline-none border-b bg-transparent focus:ring-2 focus:ring-transparent 
                    w-full  hover:none `}
            />
        </div>
        {dataRef.current && dataRef.current.length > 0 &&
            <div className="h-[150px] flex flex-col overflow-y-auto">
                {dataRef.current.map((item, index) =>
                    <button key={index}
                        className="w-full flex hover:bg-gray-50 py-1 px-2"
                        onClick={() => {
                            onSelectAddress(item);
                        }}
                    >
                        {item.description}
                    </button>
                )}
            </div>
        }
        <div
            className="relative group2 ">
            {data.address?.address &&
                <button
                    onClick={() => data.address?.address && setOpenDetailModal(true)}
                    className="  border-2  py-2 px-3 group2-focus-within:visible invisible group2-hover:visible absolute top-3 right-2 bg-white z-[99999] ">{t("see_address")}</button>}
            {mapReady && (<MapContainer
                className="w-full h-[200px]"
                center={[data.location!.lat, data.location!.lng]}
                zoom={15}
                scrollWheelZoom={true}>
                <TileLayer
                    url="http://{s}.tile.osm.org/{z}/{x}/{y}.png"
                />
                <MapWithMarker address={address} />
            </MapContainer>)}

        </div>
        <Modal
            className="ant-detail-address"
            open={openDetailModal}
            footer={null} closable={false}
        >
            <ModalDetailAddress
                mapCenter={data.location}
                onCloseModal={(value) => setOpenDetailModal(value)} />
        </Modal>


    </div>
})

const MapWithMarker = ({ address }) => {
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
                {address?.formatted_address}
            </Popup>
        </Marker>
    );
};

