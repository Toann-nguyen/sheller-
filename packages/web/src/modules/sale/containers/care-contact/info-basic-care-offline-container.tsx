import { useProviderCareOfflineContext } from "core-modules";
import { GoongMapAPI, SystemAPI, dataTypeAddressCareOffline } from "core-server";
import { debounce } from "debounce";
import L from "leaflet";
import 'leaflet-routing-machine/dist/leaflet-routing-machine.css';
import "leaflet/dist/leaflet.css";
import { observer } from "mobx-react";
import moment from "moment";
import React, { useEffect, useReducer, useState } from "react";
import { useTranslation } from "react-i18next";
import { MapContainer, Marker, Popup, TileLayer, useMap } from 'react-leaflet';
import { SelectCityDistrictWard } from "src/based/containers/select-adress-city-district-ward";
import { CheckBox, DatePickerAnt, RadioGroup } from "web-components";

interface IProps {

}


export const InfoBasicCareOfflineContainer = observer((props: IProps) => {
    const { data, setAddress, address } = useProviderCareOfflineContext();
    const [t, i18n, ready] = useTranslation('contact', { keyPrefix: 'care_offline_contact' });
    const [, forceUpdate] = useReducer(x => x + 1, 0);
    const dataRef = React.useRef<any>([]);
    const inputRef = React.useRef<any>();
    const [mapCenter, setMapCenter] = useState({
        lat: 20.9963684, // Example latitude
        lng: 105.8407079, // Example longitude
    });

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


    const searchPlaces = async (query) => {
        try {
            const response = await fetch(`https://nominatim.openstreetmap.org/search?format=json&q=${query}&accept-language=vi`);
            console.log('response', response)
        } catch (error) {
            console.error('Error fetching data:', error);
        }
    };

    return <div className="w-full flex flex-col">
        <span className='font-medium'>{t("info")}</span>
        <div className='w-full flex flex-row'>
            <div className='w-full flex flex-col space-y-1 '>
                <div className='flex flex-row items-center space-x-2'>
                    <span className='text-md flex-none w-[100px] text-right'>{t("time")}:</span>
                    <div className='flex flex-row space-x-10'>
                        <DatePickerAnt
                            picker={"time"}
                            format={"HH:mm"}
                            onChange={(value: any) => {
                                data.time = moment(value);
                            }}
                            value={moment(data.time)}
                            placeholder={t('time')!}
                            className='border-t-0 border-x-0 border-b rounded-none '

                        />
                        <DatePickerAnt picker={"date"}
                            format={"DD/MM/YYYY"}
                            onChange={(value: any) => {
                                data.date = moment(value);
                            }}
                            value={data.date}
                            className='border-t-0 border-x-0 border-b rounded-none '
                        />
                    </div>
                </div>
                <div className="flex flex-row w-full space-x-2">
                    <span className="text-md flex-none w-[100px] text-right">{t("address")}:</span>
                    <div className="w-full">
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

                </div>
                <div className="flex flex-row w-full space-x-2">
                    <span className="text-md flex-none w-[100px] text-right">{t("address_detail")}:</span>
                    <div className="w-full">
                        <input
                            placeholder={t("enter_address_detail") || ""}
                            ref={inputRef}
                            onChange={getPlace}
                            autoComplete="off"
                            className={`focus:outline-none border-b bg-transparent focus:ring-2 focus:ring-transparent 
                    w-full  hover:none `}
                        />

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
                </div>
            </div>
        </div>
        <div className="w-full flex flex-row py-4">
            <div className="w-[100px] flex-none" />
            <MapContainer
                className="w-[400px] h-[200px]"
                center={[mapCenter.lat, mapCenter.lng]}
                zoom={15}

                scrollWheelZoom={true}>
                <TileLayer
                    // attribution='&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors'
                    // url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
                    // attribution='&copy; <a href="http://osm.org/copyright">OpenStreetMap</a> contributors'
                    url="http://{s}.tile.osm.org/{z}/{x}/{y}.png"
                />
                <MapWithMarker address={address} />
                {/* <Polyline positions={[[20.950693, 105.853256], [20.975460, 105.835226]]} color="blue" /> */}
                {/* <Routing /> */}
            </MapContainer>

        </div>
        <div className='w-full flex flex-col space-y-1 pt-2'>
            <div className='flex flex-row w-full space-x-2'>
                <span className="text-md flex-none w-[100px] text-right">{t("type_address")}:</span>
                <RadioGroup primary data={dataTypeAddressCareOffline} onChange={(value) => data.address_type = value}
                    value={data.address_type}
                    className="flex flex-wrap"
                    renderValue={(value) => t(value)}
                />
            </div>
            <div className='flex flex-row w-full space-x-2 items-center'>
                <span className="text-md flex-none w-[100px] text-right">{t("status")}:</span>
                <CheckBox primary size="xs" label={t("not_meet")!} checked={data.status} onChange={() => data.status = !data.status} />
            </div>
            <div className='flex flex-col w-full space-y-2 items-start'>
                <span className="text-md flex-none w-[100px] text-right">{t("target")}:</span>
                <textarea
                    className='resize-none w-[100%] border h-[144px] focus:outline-none border-gray-100 px-3 py-2.5'
                    placeholder={t('enter_target')!}
                    onChange={(describe) => (data.purpose = describe.target.value)}
                    value={data.purpose || ""}
                />
            </div>
        </div>
    </div >
})

import { createControlComponent } from "@react-leaflet/core";
import "leaflet-routing-machine";

const createRoutineMachineLayer = (props) => {
    const instance = L.Routing.control({
        waypoints: [
            L.latLng(20.950693, 105.853256),
            L.latLng(20.975460, 105.835226)
        ],
        lineOptions: {
            styles: [{ color: "#6FA1EC", weight: 4 }]
        },
        show: false,
        addWaypoints: false,
        routeWhileDragging: true,
        draggableWaypoints: true,
        fitSelectedRoutes: true,
        showAlternatives: false
    });

    return instance;
};

export const Routing = createControlComponent(createRoutineMachineLayer);


const MapWithMarker = ({ address }) => {
    const map = useMap();

    // Function to move the map to a new position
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