import { debounce } from "debounce";
import 'leaflet-routing-machine/dist/leaflet-routing-machine.css';
import "leaflet/dist/leaflet.css";
import { observer } from "mobx-react";
import React, { useEffect, useReducer, useState } from "react";
import { useTranslation } from "react-i18next";
import { MapContainer, Marker, Popup, TileLayer, useMap, useMapEvents } from 'react-leaflet';
import { SelectCityDistrictWard } from "src/base/containers/select-address-city-district-wad";
import { useCreateCameraContext } from "src/context/systerm/camera/create-camera-context";
import { STEP_CAMERA } from "src/model/camera-model";
import { GoongMapAPI } from "src/server-api/api/goong.map.api";
import { SystemAPI } from "src/server-api/api/systems.api";
import { ButtonBase } from "web-components";

export const SelectAddressStep2 = observer(() => {
    const [t,] = useTranslation("camera");
    const { data, onStep2, setAddress, address } = useCreateCameraContext();
    const [, forceUpdate] = useReducer(x => x + 1, 0);
    const dataRef = React.useRef<any>([]);
    const inputRef = React.useRef<any>();
    const [mapCenter, setMapCenter] = useState({
        lat: 20.9963684, // Example latitude
        lng: 105.8407079, // Example longitude
    });
    const [addressInfo, setAddressInfo] = useState<any>(null);

    const onEnd = () => {
        data.step = STEP_CAMERA.SET_COORDINATES_STEP3
    }

    const getPlace = debounce((e) => {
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
    }, 500)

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
            setMapCenter(res.Data.result?.geometry?.location)
            dataRef.current = [];
            forceUpdate();
        })
    }
    const handleMapClick = async (event) => {
        const { lat, lng } = event.latlng;
        try {
            const response = await fetch(
                `https://nominatim.openstreetmap.org/reverse?lat=${lat}&lon=${lng}&format=json`
            );

            if (!response.ok) {
                throw new Error(`HTTP error! Status: ${response.status}`);
            }

            const data = await response.json();
            const { address } = data;
            setAddressInfo(address);
            console.log("addressInfo", address);
        } catch (error) {
            console.error('Error fetching address info:', error);
        }
    };
    const MapEventsHandler = ({ handleMapClick }) => {
        useMapEvents({
            click: (e) => handleMapClick(e),
        });
        return null;
    };
    console.log("address", addressInfo);
    // useEffect(() => {
    //     if (addressInfo) {
    //         data.address!.province = addressInfo.city
    //         data.address!.district = addressInfo.quarter
    //         data.address!.ward = addressInfo.quarter

    //     }
    // }, [addressInfo])


    return <div className=" flex flex-col mt-5 w-full bg-white px-6 pt-6 pb-[150px]">
        <span className="text-lxl font-medium">{t("address")}</span>
        <span className="text-gray-500">{t("desc_step2_camera")}</span>
        <div className=" pt-5 w-full flex flex-row gap-x-[23px]">
            <div className="w-full flex flex-row py-4">
                <MapContainer
                    className="w-[635px] h-[380px]"
                    center={[mapCenter.lat, mapCenter.lng]}
                    zoom={15}

                    scrollWheelZoom={true}

                >
                    <TileLayer
                        url="http://{s}.tile.osm.org/{z}/{x}/{y}.png"
                    />
                    <MapWithMarker address={address} />
                    <MapEventsHandler handleMapClick={handleMapClick} />
                </MapContainer>
            </div>
            <div className=" flex flex-col">
                <span className="pb-5 text-llg font-medium">{t("localtion_install")}</span>
                <div className=" flex flex-col relative">
                    <input
                        ref={inputRef}
                        onChange={getPlace}
                        autoComplete="off"
                        placeholder={t("enter_detail_address")!}
                        className="w-[494px] focus:outline-none border-b caret-green-400 focus:border-green-400" />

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
                </div>
                <SelectCityDistrictWard
                    className=" mt-4"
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
                <div className=" flex gap-x-5">
                    <input disabled
                        // value={mapCenter.lat}
                        placeholder={t("latitude")!}
                        className=" w-[132px] rounded self-start px-4 py-[9px] mt-[26px] border focus:outline-none" />
                    <input disabled
                        // value={mapCenter.lng}
                        placeholder={t("longitude")!}
                        className=" w-[132px] rounded self-start px-4 py-[9px] mt-[26px] border focus:outline-none" />
                </div>
            </div>
        </div>
        <div className=" pt-5 space-x-2 flex flex-row">
            <ButtonBase
                onClick={onStep2}
                iconLeft="location-outline"
                template="ActionOrange"
                size="xs"
                label={t("add_address")!} />
            <ButtonBase
                onClick={onEnd}
                iconLeft="done-outline"
                template="ActionBaseBorder"
                size="xs"
                label={t("end_not_address")!} />
        </div>
    </div>
})

const MapWithMarker = ({ address }) => {
    const map = useMap();
    const moveToNewPosition = () => {
        if (map) {
            map.setView([address.geometry.location.lat, address.geometry.location.lng], map.getZoom()); // Change the view to the new position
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