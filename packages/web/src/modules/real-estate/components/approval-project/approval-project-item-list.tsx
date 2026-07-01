import classNames from "classnames";
import { CURRENCY_MONEY, dataRealEstateCategories, dataRentalPurposeProject } from "core-assets";
import { currencyFormat, uuidToColor } from "core-common";
import { ProjectRealEstateModel } from "core-model";
import { PROJECT_COMPANY_POSITION } from "core-server";
import { observer } from "mobx-react";
import moment from "moment";
import { useState } from "react";
import { useTranslation } from "react-i18next";
import { MoreDropdownApprovalProjectItem } from "src/modules/real-estate/components/approval-project/more-dropdown-approval-project-item";
import { ListAvatarUser } from "src/modules/real-estate/components/project-survey/list-avatar-user";
import { v4 } from "uuid";
import { IconBase, ImageView } from "web-components";

interface IProps {
  item: ProjectRealEstateModel;
  itemView?: boolean;
  setItemView: (value: boolean) => void;
}

export const ApprovalProjectItemList = observer(({ item, itemView, setItemView }: IProps) => {
  const [t] = useTranslation("real_estate", { keyPrefix: "list" });
  const [isOpenDropdownMore, setOpenDropdownMore] = useState(false)

  const renderItemByPosition = (pos) => {
    return item?.project_company?.find(item => item.position === pos)
  }

  const renderCategory = (idCat) => {
    let dataCat = dataRealEstateCategories.find(it => it.id === idCat)
    if (dataCat?.id) {
      return <div className="px-1.5 py-0.5 flex flex-none items-center gap-1 text-lmd text-blue-400 bg-blue-50 rounded-full">
        <IconBase icon={dataCat?.icon} size={16} color="currentColor" />
        <span>{t(dataCat?.label)}</span>
      </div>
    }
    return undefined
  }


  const renderRentalPurpose = (id: Number) => {
    let data = dataRentalPurposeProject?.find(item => item.id === id)
    if (data?.id) {
      return <span className="text-llg flex-none text-orange-400">
        {t(data?.label)}
      </span>
    }
    return undefined
  }

  return (<div
    key={item?.code}
    className={classNames("flex w-full p-3 bg-white flex-row gap-3 flex-none items-start text-lmd text-gray-700 hover:shadow-lg cursor-pointer",
      { "h-[146px]": !itemView },
      { "h-[102px]": itemView }
    )}>
    <div className={classNames("flex-none relative",
      { "w-[160px] h-[90px]": !itemView },
      { "w-[90px] h-[50px]": itemView }
    )}>
      {item?.image_ids?.length > 0 ?
        <ImageView id={item?.image_ids[0]} className="w-full h-full object-cover" />
        :
        <ImageView src="/images/building.png" className="w-full h-full 1`object-cover" />}
      <div className="h-6 w-6 flex items-center justify-center flex-none text-orange-400 absolute -bottom-2 -right-2 bg-white rounded-full">
        <IconBase icon="complete" size={22} color="currentColor" />
      </div>
    </div>
    <div className={classNames("w-full h-full flex flex-col",
      { "gap-1.5": itemView }
    )}>
      <div className="w-full flex flex-row justify-between gap-4"

      >
        <div className="flex items-center gap-3">
          <span
            className="text-llg text-gray-900 font-medium line-clamp-1"
            onClick={() => setItemView(true)}>
            {`(${item?.code}) ${item?.name}`}
          </span>
          {!itemView && renderCategory(item?.category_id)}
        </div>
        {!itemView && <div className="flex items-center gap-2">
          {renderRentalPurpose(Number(item?.rental_purpose?.[0]))}
          <MoreDropdownApprovalProjectItem
            isOpen={isOpenDropdownMore}
            setOpen={setOpenDropdownMore}
          />
        </div>}
      </div>
      <div className="w-full h-full flex flex-row">
        <div className={classNames("flex flex-col gap-1",
          { "w-[45%]": !itemView },
          { "w-full": itemView }
        )}>
          {!itemView && <div className="flex gap-1">
            <IconBase icon="star-outline" size={16} color={"currentColor"} />
            <span className="line-clamp-1">{t("formality")}: Thuê cho thuê?</span>
          </div>}
          {!itemView && <div className="flex gap-1">
            <IconBase icon="profile-outline" size={16} color={"currentColor"} />
            <span className="line-clamp-1">{t("invester")}: {renderItemByPosition(PROJECT_COMPANY_POSITION.INVESTOR)?.company?.name}</span>
          </div>}
          <div className="flex flex-col gap-1">
            <div className="flex gap-1">
              <IconBase icon="location-outline" size={16} color={"currentColor"} />
              <span className="line-clamp-1">{t("address")}: {item?.address}</span>
            </div>
            <div className="flex gap-1">
              <div className="w-4 flex-none"></div>
              <span className="line-clamp-2">{`${item?.ward}, ${item?.district}, ${item?.province}`}</span>
            </div>

          </div>
        </div>
        {!itemView && <div className="w-[55%] h-full flex flex-col ">
          <div className="flex flex-row justify-between">
            <div className="flex flex-col gap-1">
              <div className="flex gap-1">
                <IconBase icon="powermeter-outline" size={16} color={"currentColor"} />
                <div className="flex gap-1 line-clamp-1">
                  <span>{t("electricity")}:</span>
                  <span>3.800</span>
                  <span className="text-gray-500">VNĐ/Kwh</span>
                </div>
              </div>
              <div className="flex gap-1">
                <IconBase icon="watermeter-outline" size={16} color={"currentColor"} />
                <div className="flex gap-1 line-clamp-1">
                  <span>{t("water")}:</span>
                  <span>100.000</span>
                  <span className="text-gray-500">VNĐ/người/tháng</span>
                </div>
              </div>
              <div className="flex gap-1">
                <IconBase icon="pricing-outline" size={16} color={"currentColor"} />
                <div className="flex gap-1 line-clamp-1">
                  <span>{t("service_fee")}:</span>
                  <span>100.000</span>
                  <span className="text-gray-500">VNĐ/người/tháng</span>
                </div>
              </div>
            </div>
            <div className="flex flex-col gap-1 text-end">
              <span className="text-gray-500">Cọc giữ chỗ tối thiểu</span>
              <div className="text-[18px] leading-[24px] font-medium">{currencyFormat(Number(3000000))} {CURRENCY_MONEY.VND}</div>
            </div>
          </div>
          <div className="w-full h-full flex justify-between items-end">
            <div className="flex items-center gap-2 text-gray-700">
              <div className="h-6 w-6 flex-none flex items-center justify-center">
                <IconBase icon="market-outline" size={16} color={"currentColor"} />
              </div>
              <div className="h-6 w-6 flex-none flex items-center justify-center">
                <IconBase icon="pet-outline" size={16} color={"currentColor"} />
              </div>
              <div className="h-6 w-6 flex-none flex items-center justify-center">
                <IconBase icon="parking-outline" size={16} color={"currentColor"} />
              </div>
              <div className="h-6 w-6 flex-none flex items-center justify-center">
                <IconBase icon="pool-outline" size={16} color={"currentColor"} />
              </div>
              <div className="h-6 w-6 flex-none flex items-center justify-center">
                <IconBase icon="gym-outline" size={16} color={"currentColor"} />
              </div>
            </div>
            <div className="flex items-center gap-2">
              <span className="text-gray-500">{t('last_update')}: {moment(item?.created_at)?.format("DD/MM/YYYY")}</span>
              <div
                style={{ backgroundColor: uuidToColor(v4()) }}
                className="w-6 h-6 rounded-full text-white flex-none justify-center items-center flex">
                <span className="font-medium text-lmd">{"N".charAt(0).toLocaleUpperCase()}</span>
              </div>
              <div className="h-6 w-[1px] border-r border-gray-200"></div>
              <ListAvatarUser />
            </div>
          </div>
        </div>}
      </div>
    </div>

  </div>
  )
})

