import { uuidToColor } from "core-common";
import { ProjectRealEstateModel } from "core-model";
import { observer } from "mobx-react";
import moment from "moment";
import { useTranslation } from "react-i18next";
import { v4 } from "uuid";
import { IconBase, ImageView } from "web-components";

interface IProps {
  data?: ProjectRealEstateModel;
}

export const InformationProjectSurveyDetail = observer(({ data }: IProps) => {
  const [t, i18n, ready] = useTranslation('real_estate', { keyPrefix: 'detail' });
  return (
    <div className="h-[114px] w-full p-3 border-b border-gray-100 flex gap-3 text-lmd text-gray-700">
      <div className="w-[160px] h-[90px] flex-none">
        {data?.image_ids && data?.image_ids?.length > 0 ?
          <ImageView id={data?.image_ids?.[0]} className="object-cover w-full h-full" />
          :
          <ImageView src="/images/building.png" className="object-cover w-full h-full" />
        }
      </div>
      <div className="w-full flex flex-col gap-1.5">
        <span className="text-llg text-gray-900 font-medium">{data?.code ? `(${data?.code}) ${data?.name}` : t('no_information_project')}</span>
        <div className="w-full flex flex-row justify-between">
          <div className="flex flex-col gap-1">
            <div className="flex gap-1">
              <IconBase icon="profile-outline" size={16} color={"currentColor"} />
              <span>{t("invester")}: {data?.investors?.[0]?.name || t('no_information_investor')}</span>
            </div>
            <div className="flex flex-col gap-1">
              <div className="flex gap-1">
                <IconBase icon="location-outline" size={16} color={"currentColor"} />
                <span className="line-clamp-1">{t("address")}: {data?.address || t('no_information_address')}</span>
              </div>
              <div className="flex gap-1">
                <div className="w-4 flex-none"></div>
                <span>{data?.province ? `${data?.ward}, ${data?.district}, ${data?.province}` : undefined}</span>
              </div>
            </div>
          </div>
          <div className="h-full flex items-end justify-end">
            <div className="flex items-center gap-2">
              <span className="text-gray-500">{t('last_update')}: {data?.created_at ? moment(data.created_at).format("DD/MM/YYYY") : t('no_information')}</span>
              {data?.created_by?.id ? <div
                style={{ backgroundColor: uuidToColor(v4()) }}
                className="w-6 h-6 rounded-full text-white flex-none justify-center items-center flex">
                <span className="font-medium text-lmd">{data?.created_by?.fullname?.charAt(0).toLocaleUpperCase()}</span>
              </div> : undefined}
            </div>
          </div>
        </div>
      </div>
    </div>
  )
})
