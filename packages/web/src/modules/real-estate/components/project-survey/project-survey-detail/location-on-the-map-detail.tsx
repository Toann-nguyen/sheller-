import { MapModel } from "core-model";
import { GoongMapAPI, KEY_PERSONAL_SERVICE, SystemAPI } from "core-server";
import { Popup } from "devextreme-react";
import { observer } from "mobx-react";
import React, { useEffect, useReducer } from "react";
import { useTranslation } from "react-i18next";
import { MapContainer, Marker, TileLayer, useMap } from "react-leaflet";
import { CollapseExtend, IconBase, InputEditing } from "web-components";
import { SelectCityDistrictWard } from "web-container";
import { LabelProjectSurveyDetail } from "./label-project-survey-detail";


interface IProps {
  data?: MapModel;
  isUpdate?: boolean;
  checkShowContent: (key: string) => boolean;
}

export const LocationOnTheMapDetail = observer(({ isUpdate, data, checkShowContent }: IProps) => {
  const [t, i18n, ready] = useTranslation('real_estate', { keyPrefix: 'detail' });
  const [_, forceUpdate] = useReducer(x => x + 1, 0)
  const dataRef = React.useRef<any>([]);
  const inputRef = React.useRef<any>();

  const getPlace = (e) => {
    if (!e.target.value) {
      dataRef.current = [];
      data!.address! = "";
      forceUpdate();
      return;
    }
    // searchPlaces(e.target.value);
    data!.address = e.target.value
    dataRef.current = [];
    GoongMapAPI.autoComplate(data!.address!, "21.013715429594125,%20105.79829597455202").then((res) => {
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
                    data!.province = resProvince.Data.data[0];
                    data!.district = resDistrict.Data.data[0];
                    data!.ward = resWard.Data.data[0];
                    data!.address = res.Data.result.name;

                  }
                })
              }
            })
          }
        })
      }
      // setAddress(res.Data.result);
      data = res.Data.result?.geometry?.location
      dataRef.current = [];
      forceUpdate();

    })
  }


  return (
    <div className="w-full text-lmd text-gray-700 flex flex-col gap-2 px-3">
      <LabelProjectSurveyDetail label={`1.1. ${t("location_on_the_map")}`} labelKey={KEY_PERSONAL_SERVICE.LOCATION} />
      <CollapseExtend isOpen={checkShowContent(KEY_PERSONAL_SERVICE.LOCATION)}>
        <div className="h-[140px] px-3 bg-gray-50 flex items-start justify-between">
          <div className="flex flex-col gap-1 py-3">
            <div className="flex gap-1 items-center">
              <IconBase icon={"location-outline"} size={"16"} color="currentColor" />
              <InputEditing
                value={data?.address}
                className="text-lmd"
                disabled={!isUpdate}
                onChange={value => {
                  if (data) {
                    data.address = value
                  }
                }}
              />
            </div>
            <div className="w-[420px] flex gap-1 items-center">
              <div className="w-4 flex-none"></div>
              {isUpdate && <SelectCityDistrictWard
                placeholder={t("enter_address2")!}
                onSelect={(province, district, ward) => {
                  if (data) {
                    data!.district = district.name
                    data!.province = province.name
                    data!.ward = ward.name
                    data!.district_gso_id = district.gso_id
                    data!.province_gso_id = province.gso_id
                    data!.ward_gso_id = ward.gso_id
                    forceUpdate();
                  }
                }}
                provinceProps={data?.province}
                districtProps={data?.district}
                wardProps={data?.ward}
                displayValue={data?.province ? `${data?.ward} - ${data?.district} - ${data?.province}` : undefined}
              />}
              {!isUpdate && <span className="text-md">{data?.province ? `${data?.ward} - ${data?.district} - ${data?.province}` : undefined}</span>}
            </div>
            {isUpdate &&
              <div className="w-[420px] flex gap-1">
                <div className="w-4 flex-none"></div>
                <div className="flex gap-4">
                  <input className="text-lmd outline-none border-b border-gray-100 focus:border-blue-300 bg-gray-50"
                    placeholder={t('longitude')!}
                    onChange={e => {
                      if (data) {
                        data.lng = e.target.value
                      }
                    }}
                  />
                  <input className="text-lmd outline-none border-b border-gray-100 focus:border-blue-300 bg-gray-50"
                    placeholder={t('latitude')!}
                    onChange={e => {
                      if (data) {
                        data.lat = e.target.value
                      }
                    }}
                  />
                </div>
              </div>}
          </div>
          <div
            className="w-[351px] h-[124px] my-2">
            <MapContainer
              className="w-full h-full"
              center={[+Number(data?.lat || 0)! || 0, +Number(data?.lng || 0)]}
              zoom={15}
              scrollWheelZoom={true}>
              <TileLayer
                url="http://{s}.tile.osm.org/{z}/{x}/{y}.png"
              />
              <MapWithMarker address={data?.address} />
            </MapContainer>
          </div>
        </div>
      </CollapseExtend>
    </div>
  )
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