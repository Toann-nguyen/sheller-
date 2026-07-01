import { useCreateMeetupRestaurantContext } from 'core-modules';
import { GoongMapAPI, SystemAPI } from 'core-server';
import { observer } from 'mobx-react';
import React, { useReducer } from 'react';
import { useTranslation } from 'react-i18next';
import { SelectCityDistrictWard } from 'web-container';

export const CreateAddressRestaurant = observer(() => {
    const [t, i18n, ready] = useTranslation('meet-up', { keyPrefix: 'add_address' });
    const { data, address, setAddress } = useCreateMeetupRestaurantContext();
    const [, forceUpdate] = useReducer(x => x + 1, 0);
    const dataRef = React.useRef<any>([]);
    const inputRef = React.useRef<any>();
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


    return (
        <div className=" w-full space-y-3">
            <div className="flex flex-row space-x-2 items-center">
                <span className="w-[75px] flex-none text-right">{t("address")}:</span>
                <input
                    placeholder={t("enter_full_address") || ""}
                    ref={inputRef}
                    value={data.address?.address ? data.address?.address : ""}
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
            <div className="flex flex-row space-x-2 items-center">
                <span className="w-[75px] flex-none text-right"></span>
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

        </div>
    )
})
