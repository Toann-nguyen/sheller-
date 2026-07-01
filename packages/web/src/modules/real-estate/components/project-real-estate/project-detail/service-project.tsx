import { observer } from "mobx-react";
import { useTranslation } from "react-i18next";
import { LabelItemProjectDetail } from "src/modules/real-estate/components/project-real-estate/project-detail/label-item-project-detail";
import { IconBase } from "web-components";

export const ServiceProjectComponent = observer(() => {
  const [t] = useTranslation('real_estate', { keyPrefix: 'detail' });
  return <div className="w-full text-lmd text-gray-700">
    <LabelItemProjectDetail
      icon={"service-outline"}
      label={'service'}
    />
    <div className="flex flex-col gap-2.5 mx-3 py-3 border-b border-gray-100">
      <div className="grid grid-cols-6">
        <div className="col-span-2 flex items-center gap-1">
          <IconBase icon="parking-outline" size={16} color="currentColor" />
          <span>{t('car_parking')}</span>
        </div>
        <div className="col-span-1">{t('number_of_seats')}: 10</div>
        <div className="col-span-3 flex justify-end">{t('service_fee')}: 300.000 VNĐ/chiếc/tháng</div>
      </div>
      <div className="grid grid-cols-6">
        <div className="col-span-2 flex items-center gap-1">
          <IconBase icon="parking-outline" size={16} color="currentColor" />
          <span>{t('motorbike_paking')}</span>
        </div>
        <div className="col-span-1">{t('number_of_seats')}: 10</div>
        <div className="col-span-3 flex justify-end">{t('service_fee')}: 300.000 VNĐ/chiếc/tháng</div>
      </div>
      <div className="grid grid-cols-6">
        <div className="col-span-2 flex items-center gap-1">
          <IconBase icon="parking-outline" size={16} color="currentColor" />
          <span>{t('bicycles_paking')}</span>
        </div>
        <div className="col-span-1">{t('number_of_seats')}: 10</div>
        <div className="col-span-3 flex justify-end">{t('service_fee')}: 300.000 VNĐ/chiếc/tháng</div>
      </div>
      <div className="grid grid-cols-6">
        <div className="col-span-2 flex items-center gap-1">
          <IconBase icon="parking-outline" size={16} color="currentColor" />
          <span>{t('electice_paking')}</span>
        </div>
        <div className="col-span-1">
          <div className="flex gap-3">
            <div className="flex gap-1">
              <span>10</span>
              <IconBase icon="car-outline" size={16} color="currentColor" />
            </div>
            <div className="flex gap-1">
              <span>10</span>
              <IconBase icon="motobike-outline" size={16} color="currentColor" />
            </div>
            <div className="flex gap-1">
              <span>10</span>
              <IconBase icon="bikeparking-outline" size={16} color="currentColor" />
            </div>
          </div>
        </div>
        <div className="col-span-3 flex justify-end">{t('service_fee')}: 300.000 VNĐ/chiếc/tháng</div>
      </div>
    </div>
    <div className="flex flex-col gap-2.5 p-3">
      <div className="flex items-center gap-1">
        <IconBase size={16} icon="electric-outline" color="currentColor" />
        <span className="flex-none">{t('daily_electricity')}:</span>
        <span>4.000 VNĐ/Kwh</span>
      </div>
      <div className="flex items-center gap-1">
        <IconBase size={16} icon="water-outline" color="currentColor" />
        <span className="flex-none">{t('daily_water')}:</span>
        <span>100.000 VNĐ/người/tháng</span>
      </div>
      <div className="flex items-center gap-1">
        <IconBase size={16} icon="website-outline" color="currentColor" />
        <span className="flex-none">{t('high_speed_internet_service')}:</span>
        <span>100.000 VNĐ/người/tháng</span>
      </div>
    </div>
  </div>
})
