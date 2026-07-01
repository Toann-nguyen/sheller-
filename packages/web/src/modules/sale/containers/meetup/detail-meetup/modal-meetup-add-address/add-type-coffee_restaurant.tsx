import { mdiCar, mdiInvoiceText } from '@mdi/js';
import { Icon } from '@mdi/react';
import { Modal } from "antd";
import { CURRENCY_MONEY } from "core-assets";
import { currencyFormat, currencyFormatToInt } from 'core-common';
import { UploadFileCase, useCreateAddressMeetup } from "core-modules";
import { GoongMapAPI, ImagesProductModel, SystemAPI } from 'core-server';
import 'leaflet-routing-machine/dist/leaflet-routing-machine.css';
import "leaflet/dist/leaflet.css";
import { observer } from "mobx-react";
import moment from "moment";
import React, { useEffect, useReducer, useState } from 'react';
import { useTranslation } from "react-i18next";
import { MapContainer, Marker, Popup, TileLayer, useMap } from "react-leaflet";
import { MeetupOptionSelect } from "src/modules/sale/components/create-meetup/meetup-option-select";
import { v4 } from "uuid";
import { Colors } from "web-assets";
import { uploadProcessService } from 'web-common';
import { CheckBox, CollapseExtend, DatePickerAnt, IconBase, InputEditing, UploadSingleImage } from "web-components";
import { SelectCityDistrictWard } from "web-container";
import { ModalDetailAddress } from './modal-detail-address/modal-detail-address';

export const AddTypeCoffeeRestaurant = observer(() => {
    const [t, i18n, ready] = useTranslation('meet-up', { keyPrefix: 'add_address' });
    const { data, setAddress, address } = useCreateAddressMeetup();
    const [showInfo, setShowInfo] = useState<boolean>(false);
    const [, forceUpdate] = useReducer(x => x + 1, 0);
    const dataRef = React.useRef<any>([]);
    const inputRef = React.useRef<any>();
    const [openDetailModal, setOpenDetailModal] = useState(false)
    // const [mapCenter, setMapCenter] = useState({
    //     lat: 20.9963684, // Example latitude
    //     lng: 105.8407079, // Example longitude
    // });

    const dataStyle = [
        {
            label: t("style_us")!,
            key: 1
        },
        {
            label: t("style_vn")!,
            key: 2
        },
        {
            label: t("style_asia")!,
            key: 3
        },
        {
            label: t("style_other")!,
            key: 4
        },
    ]

    const dataConformity = [
        {
            label: t("conformity_for_receive_guests")!,
            key: 1
        },
        {
            label: t("conformity_for_having_lunch")!,
            key: 2
        },
        {
            label: t("conformity_for_having_dinner")!,
            key: 3
        },
        {
            label: t("conformity_for_regular_guests")!,
            key: 4
        },
        {
            label: t("conformity_for_vip_guests")!,
            key: 5
        },
    ]

    const minTime = moment(data!.open_time);

    // Function to disable hours, minutes, and seconds before the minimum time
    const disabledHours = () => {
        const hours: any = [];
        for (let i = 0; i < 24; i++) {
            if (i < minTime.hours()) {
                hours.push(i);
            }
        }
        return hours;
    };

    const disabledMinutes = (selectedHour) => {
        if (selectedHour === minTime.hours()) {
            const minutes: any = [];
            for (let i = 0; i < 60; i++) {
                if (i < minTime.minutes()) {
                    minutes.push(i);
                }
            }
            return minutes;
        }
        return [];
    };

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
    const readFile = (file) => {
        if (file) {
            let item = new ImagesProductModel()
            item.image_link = URL.createObjectURL(file);
            item.id_mapping = v4();
            data.images = item;
            let uc = new UploadFileCase(file, file.name);
            uploadProcessService.doJob(uc, true, item.id_mapping).then(async (resFile) => {
                if (resFile) {
                    item.id = resFile.id;
                }
            })
        }
    }
    const onChangePrice = (value) => {
        let newValue = value.length === 0 ? 0 : value;
        data!.price = Number(currencyFormatToInt(newValue));
    }
    console.log("data?.image_ids", data?.image_ids);

    return <div className=" space-y-3 py-4 text-gray-900">
        <div className="flex flex-row space-x-2 items-center">
            <span className="w-[75px] text-right">{t("name")}:</span>
            <InputEditing
                placeholder={t('name_placeholder')!}
                onChange={(value) => data!.name = value}
                value={data.name}
            />
        </div>
        {data.error_name && <span className="ml-[70px] text-lxs text-red-400">{t("err_name")}</span>}

        <div className=' w-full flex flex-row'>
            <div className=' w-2/3 space-y-4'>
                <div className="flex flex-row space-x-2 items-center">
                    <span className="w-[75px] text-right flex-none">{t("style")}:</span>
                    <div className='flex flex-row items-center space-x-2'>
                        {data.styles.map((item, index) =>
                            <button key={index} className='flex flex-row items-center bg-blue-50 rounded-2xl'>
                                <span className='pl-2.5 pr-2 text-blue-600'>{dataStyle.find(x => x.key == item)?.label}</span>
                                <button onClick={() => data.styles = data.styles.filter(x => x !== item)}
                                    className='p-1'
                                >
                                    <IconBase icon='close-outline' size={"16px"} color={Colors.gray[500]} />
                                </button>
                            </button>
                        )}
                        <MeetupOptionSelect data={dataStyle.filter(x => !data.styles.find(y => String(y) === String(x.key)))}
                            onSelect={(item) => data.styles = [...data.styles, item]}
                        />
                    </div>

                </div>
                {data.err_style && <span className="ml-[70px] text-lxs text-red-400">{t("err_style")}</span>}
                <div className="flex flex-row items-center justify-between">
                    <div>
                        <div className="flex flex-row space-x-2 items-center ">
                            <span className="w-[75px] text-right flex-none">{t("price")}:</span>
                            <input
                                className={`focus:outline-none bg-transparent focus:ring-2 focus:ring-transparent w-[100px] border-b  hover:none text-right`}
                                onChange={(e) => onChangePrice(e.target.value)}
                                value={data?.price && !isNaN(data?.price) && String(data?.price) !== "0" ?
                                    currencyFormat(data?.price) : ""}
                            />
                            <span>{CURRENCY_MONEY.VND}/{t("person")}</span>
                        </div>
                        {data.err_price && <span className="ml-[70px] text-lxs text-red-400">{t("err_price")}</span>}
                    </div>

                </div>
                <div className="flex flex-row space-x-2 items-center justify-between">
                    <div>
                        <div className='flex flex-row items-center space-x-2'>
                            <span className="w-[75px] text-right flex-none">{t("conformity")}:</span>
                            <div className='flex flex-row items-center gap-3 flex-wrap'>
                                {data.conformity.map((item, index) =>
                                    <button key={index} className=' flex flex-row items-center bg-blue-50 rounded-2xl'>
                                        <span className='pl-2.5 pr-2 text-blue-600 whitespace-nowrap'>{dataConformity.find(x => x.key == item)?.label}</span>
                                        <button onClick={() => data.conformity = data.conformity.filter(x => x !== item)}
                                            className='p-1'
                                        >
                                            <IconBase icon='close-outline' size={"16px"} color={Colors.gray[500]} />
                                        </button>
                                    </button>
                                )}
                                <MeetupOptionSelect data={dataConformity.filter(x => !data.conformity.find(y => String(y) === String(x.key)))}
                                    onSelect={(item) => data.conformity = [...data.conformity, item]}
                                />
                            </div>
                        </div>
                        {data.err_conformity && <span className="ml-[70px] text-lxs text-red-400">{t("err_confomity")}</span>}
                    </div>
                </div>
                <div className="flex flex-row items-center space-x-2">
                    <span className=''>{t("open_time")}:</span>
                    <span className=''>{t("from")}:</span>
                    <DatePickerAnt
                        picker={"time"}
                        format={"HH:mm"}
                        onChange={(value: any) => {
                            data!.open_time = moment(value);
                        }}
                        minuteStep={15}
                        value={moment(data!.open_time)}
                        placeholder={t('time')!}
                        className='border-0 border-b border-gray-50 group-hover:border-blue-400 hover:border-b px-[3px] rounded-none w-[45px] py-0 bg-transparent'
                    // inputRender={renderCustomValueDisplay}
                    />
                    <span className=''>{t("to")}:</span>
                    <DatePickerAnt
                        picker={"time"}
                        format={"HH:mm"}
                        minuteStep={15}
                        onChange={(value: any) => {
                            data!.end_time = moment(value);
                            console.log("data.end_time:", data.end_time);
                        }}
                        disabledHours={disabledHours}
                        disabledMinutes={disabledMinutes}
                        value={moment(data!.end_time)}
                        className='border-0 border-b border-gray-50 group-hover:border-blue-400 hover:border-b px-[3px] rounded-none w-[45px] py-0 bg-transparent'
                    // inputRender={renderCustomValueDisplay}
                    />
                </div>
                <button onClick={() => setShowInfo(!showInfo)}>
                    <span className='text-blue-400 ml-7 underline underline-offset-1'>{!showInfo ? t("show_info") : t("hide_info")}</span>
                </button>
            </div>
            <div className='  self-center'>
                <UploadSingleImage
                    image={data?.image}
                    onChangeImage={(e) => {
                        readFile(e)
                    }}
                    id={data?.image_ids && data?.image_ids[0]}
                    imageSizeLabel="[16:9]"
                    width={200}
                    height={112}
                    className='w-[200x] h-[112px] text-lxs px-2 object-cover '
                />
            </div>
        </div>
        <CollapseExtend isOpen={showInfo}>
            <div className=' space-y-4'>
                <div className="flex flex-row space-x-2 items-center">
                    <span className="w-[75px] text-right flex-none">{t("option")}:</span>
                    <div className="flex flex-row items-center">
                        <CheckBox size="xs" primary
                            onChange={(e) => data.isParking = !data.isParking}
                            checked={data.isParking}
                        />
                        <Icon path={mdiCar} size={"16px"} color={Colors.gray[500]} />
                        <span>{t("slot_parking")!}</span>
                    </div>
                    <div className="flex flex-row items-center">
                        <CheckBox size="xs" primary
                            onChange={(e) => data.exportVAT = !data.exportVAT}
                            checked={data.exportVAT}
                        />
                        <Icon path={mdiInvoiceText} size={"16px"} color={Colors.gray[500]} />
                        <span>{t("export_vat")!}</span>
                    </div>
                </div>
                <div className="flex flex-row space-x-2 items-center">
                    <span className="w-[75px] flex-none text-right">{t("phone")}:</span>
                    <InputEditing
                        placeholder={t('enter_phone')!}
                        onChange={(value) => data.phone = value}
                        value={data.phone}
                    />
                </div>

                {data.err_phone && <span className="ml-[70px] text-lxs text-red-400">{t("err_phone")}</span>}
                <div className="flex flex-row space-x-2 items-center">
                    <span className="w-[75px] flex-none text-right">{t("website")}:</span>
                    <InputEditing
                        placeholder={t('enter_website')!}
                        onChange={(value) => data.website = value}
                        value={data.website}
                    />
                </div>
                <div className="flex flex-row space-x-2 items-center">
                    <span className="w-[75px] flex-none text-right">{t("note")}:</span>
                    <InputEditing
                        placeholder={t('note_placeholder')!}
                        onChange={(value) => data.note = value}
                        value={data.note}
                    />
                </div>
            </div>
        </CollapseExtend>
        <div className="flex flex-row space-x-2 items-center">
            <span className="w-[75px] flex-none text-right">{t("address")}:</span>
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
        {data.error_address && <span className=' ml-[75px] text-red-400 text-lxs'>{t("err_address")}</span>}
        <div className="flex flex-row space-x-2 items-center">
            <span className="w-[75px] flex-none text-right">{t("full_address")}:</span>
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
                    onClick={() => { data.address?.address && setOpenDetailModal(true) }}
                    className=" border-2  py-2 px-3 group2-focus-within:visible invisible group2-hover:visible absolute top-3 right-2 bg-white z-[99999] ">{t("see_address")}</button>}
            {(<MapContainer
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