import { observer } from "mobx-react";
import { useTranslation } from "react-i18next";
import { LabelItemProjectDetail } from "src/modules/real-estate/components/project-real-estate/project-detail/label-item-project-detail";

export const LocationProjectComponent = observer(() => {
  const [t] = useTranslation('real_estate', { keyPrefix: 'detail' });
  return <div className="w-full text-lmd text-gray-700">
    <LabelItemProjectDetail
      icon={"location-outline"}
      label={'location_on_the_map'}
    />
    <div className="flex gap-8 p-3 justify-between">
      <div className="flex flex-col gap-1">
        <span>43 Thạch Mỹ Lợi</span>
        <span>Phường Thạch Mỹ Lợi, quận 2, thành phố Hồ Chí Minh</span>
      </div>
      <div
        className="w-[351px] h-[124px]">
        {/* {(<MapContainer
          className="w-full h-[124px]"
          center={[21, 105]}
          zoom={30}
          scrollWheelZoom={true}>
          <TileLayer
            url="http://{s}.tile.osm.org/{z}/{x}/{y}.png"
          />
          <MapWithMarker />
        </MapContainer>)} */}
      </div>
    </div>
  </div>
})
