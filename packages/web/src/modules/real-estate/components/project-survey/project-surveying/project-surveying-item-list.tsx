import { CURRENCY_MONEY } from "core-assets";
import { currencyFormat, uuidToColor } from "core-common";
import { ProjectSurveyModel } from "core-model";
import { observer } from "mobx-react";
import { useTranslation } from "react-i18next";
import { ListAvatarUser } from "src/modules/real-estate/components/project-survey/list-avatar-user";
import { v4 } from "uuid";
import { IconBase, ImageView } from "web-components";

interface IProps {
  item: ProjectSurveyModel;
}

export const ProjectSurveyingItemList = observer(({ item }: IProps) => {
  const [t] = useTranslation("real_estate", { keyPrefix: "list" });



  return (<div className="flex w-full p-3 h-[146px] bg-white flex-row gap-3 flex-none items-start text-lmd text-gray-700 hover:shadow-md cursor-pointer hover:bg-gray-50">
    <div className="w-[160px] h-[90px] flex-none">
      <ImageView src="/images/building.png" className="object-cover" />
    </div>
    <div className="w-full h-full flex flex-col gap-1.5">
      <div className="w-full flex flex-row justify-between">
        <span className="text-llg text-gray-900 font-medium">
          (DIM_5134) 43 Thạch Mỹ Lợi
        </span>
        <span className="text-llg text-orange-400">
          {t("retail_rental")}
        </span>
      </div>
      <div className="w-full h-full flex flex-row">
        <div className="w-[45%] flex flex-col gap-1">
          <div className="flex gap-1">
            <IconBase icon="star-outline" size={16} color={"currentColor"} />
            <span className="line-clamp-1">{t("feature")}: Thuê cho thuê</span>
          </div>
          <div className="flex gap-1">
            <IconBase icon="profile-outline" size={16} color={"currentColor"} />
            <span className="line-clamp-1">{t("invester")}: Huỳnh Văn Luân</span>
          </div>
          <div className="flex flex-col gap-1">
            <div className="flex gap-1">
              <IconBase icon="location-outline" size={16} color={"currentColor"} />
              <span className="line-clamp-1">{t("address")}: 43 Thạch Mỹ Lợi</span>
            </div>
            <div className="flex gap-1">
              <div className="w-4 flex-none"></div>
              <span>Phường Thạch Mỹ Lợi, quận 2, thành phố Hồ Chí Minh</span>
            </div>

          </div>
        </div>
        <div className="w-[55%] h-full flex flex-col ">
          <div className="flex flex-row justify-between">
            <div className="flex flex-col gap-1">
              <div className="flex gap-1">
                <IconBase icon="profile-outline" size={16} color={"currentColor"} />
                <span className="line-clamp-1">{t("perform")}: Nguyễn Văn Tuấn</span>
              </div>
              <div className="flex gap-1">
                <IconBase icon="profile-outline" size={16} color={"currentColor"} />
                <span className="line-clamp-1">{t("support")}: Nguyễn Văn Thành</span>
              </div>
            </div>
            <div className="flex flex-col gap-1 text-end">
              <span className="text-gray-500">Cọc giữ chỗ tối thiểu</span>
              <div className="text-[18px] leading-[24px] font-medium">{currencyFormat(Number(3000000))} {CURRENCY_MONEY.VND}</div>
            </div>
          </div>
          <div className="w-full h-full flex justify-end items-end">
            <div className="flex items-center gap-2">
              <span className="text-gray-500">{t('last_update')}: 10/03/2024</span>
              <div
                style={{ backgroundColor: uuidToColor(v4()) }}
                className="w-6 h-6 rounded-full text-white flex-none justify-center items-center flex">
                <span className="font-medium text-lmd">{"N".charAt(0).toLocaleUpperCase()}</span>
              </div>
              <div className="h-6 w-[1px] border-r border-gray-200"></div>
              <ListAvatarUser />
            </div>
          </div>
        </div>
      </div>
    </div>
  </div>)
})
