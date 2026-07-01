import { MiningApprosalModel } from "core-model";
import { PROPS_MINING_APPROSAL_STATUS } from "core-server";
import { observer } from "mobx-react";
import moment from "moment";
import { useState } from "react";
import { useTranslation } from "react-i18next";
import { DropdownListMiningSection } from "src/based/containers/dropdown-list-mining-section";
import { MoreDropdownMiningApprosalItemList } from "src/modules/real-estate/components/mining-approsal/more-dropdown-mining-approsal-items";
import { Colors } from "web-assets";
import { IconBase } from "web-components";
import { AvatarApprove } from "../props-approval-mining/dropdown-avatar-approve";

interface IProps {
  item: MiningApprosalModel;
}

export const MiningApprosalItemList = observer(({ item }: IProps) => {
  const [t] = useTranslation("real_estate", { keyPrefix: "list" });
  const [isOpenDropdown, setOpenDropdown] = useState(false);

  const renderApproverStatus = () => {

  }

  const renderStatus = () => {
    switch (item?.status) {
      case PROPS_MINING_APPROSAL_STATUS.STATUS_APPROVAL:
        return <div className="px-2.5 h-6 rounded-full bg-yellow-100 flex flex-none flex-row items-center">
          <span className='text-lmd text-yellow-500'>{t('approving')}</span>
        </div>
      case PROPS_MINING_APPROSAL_STATUS.STATUS_APPROVAL_APPROVED:
        return <div className="px-2.5 h-6 rounded-full bg-green-50 flex flex-none flex-row items-center">
          <span className='text-lmd text-green-600'>{t('agree')}</span>
        </div>
      case PROPS_MINING_APPROSAL_STATUS.STATUS_FINISHED:
        return <div className="px-2.5 h-6 rounded-full bg-green-50 flex flex-none flex-row items-center">
          <span className='text-lmd text-green-600'>{t('complete')}</span>
        </div>
      case PROPS_MINING_APPROSAL_STATUS.STATUS_CANCELED:
        return <div className="px-2.5 h-6 rounded-full bg-red-50 flex flex-none flex-row items-center">
          <span className='text-lmd text-red-300'>{t('cancel')}</span>
        </div>
      case PROPS_MINING_APPROSAL_STATUS.STATUS_APPROVAL_REJECTED:
        return <div className="px-2.5 h-6 rounded-full bg-purple-100 flex flex-none flex-row items-center">
          <span className='text-lmd text-purple-500'>{t('refuse')}</span>
        </div>
      case PROPS_MINING_APPROSAL_STATUS.STATUS_NEW:
        return <div className="px-2.5 h-6 rounded-full bg-blue-50 flex flex-none flex-row items-center">
          <span className='text-lmd text-blue-600'>{t('new')}</span>
        </div>
      default:
        return undefined;
    }
  }

  const renderIcon = (key) => {
    switch (key) {
      case 1:
        return <div><IconBase icon="c-outline" size={20} color="" /></div>
      case 2:
        return <div><IconBase icon="r-outline" size={20} color="" /> </div >
      default:
        return undefined
    }
  }

  const theFirstSection =item.sections?.[0]

  return (<div className="flex w-full px-3 py-1.5 h-[148px] bg-white flex-row gap-3 flex-none items-start text-lmd text-gray-700 hover:shadow-md">
    <div className="w-full h-full flex flex-col">
      <div className="w-full flex flex-row justify-between">
        <div className="flex items-center gap-3 mt-1">
          <span className="text-llg text-gray-900 font-medium">
            #{item?.code}
          </span>
          {renderStatus()}
        </div>
        <MoreDropdownMiningApprosalItemList
          isOpen={isOpenDropdown}
          setOpen={setOpenDropdown}
          item={item}
        />
      </div>
      <div className="w-full h-full flex flex-row gap-4 text-lmd text-gray-700 mt-1">
        <div className="w-1/3 flex flex-col gap-1.5">
          <div className="flex gap-1">
            <IconBase icon="profile-outline" size={16} color={"currentColor"} />
            <span className="line-clamp-1">{t("proponent")}: {item?.created_by_name}</span>
          </div>
          <div className="flex gap-1">
            <IconBase icon="vali-outline" size={16} color={"currentColor"} />
            <span className="line-clamp-1">{t("departments")}: {t("no_information")}</span>
          </div>
          <div className="flex flex-col gap-1">
            <div className="flex gap-1">
              <IconBase icon="detail-3" size={16} color={"currentColor"} />
              <span className="line-clamp-1">{t("propose")}: {moment(item?.created_at).format("DD/MM/YYYY")}</span>
            </div>
          </div>
        </div>
        <div className="w-1/3 h-full flex flex-col gap-1">
          <div className="flex items-center gap-2">
            {renderIcon(item.policy_type)}
            <span className="font-medium line-clamp-1">({item.project?.code}) {item.project?.name}</span>
          </div>
          <span className="text-gray-500">{item.project?.address ? item.project?.address + "," : ""} {item.project?.ward ? item.project?.ward + "," : ""} {item.project?.district ? item.project?.district + "," : ""} {item.project?.province ? item.project?.province : ""}</span>
          <div className="flex items-center gap-5 my-0.5">
            <div className="flex gap-1 items-center">
              <IconBase size={16} color={"currentColor"} icon="detail-3" />
              <span className="flex-none">{t("start")}:</span>
              <span>{theFirstSection?.start_date ? moment(theFirstSection?.start_date).format("DD/MM/YYYY") : t("no_information")}</span>
            </div>
            <div className="flex gap-1 items-center">
              <IconBase size={16} color={"currentColor"} icon="detail-3" />
              <span className="flex-none">{t("end")}:</span>
              <span>{theFirstSection?.end_date ? moment(theFirstSection?.end_date).format("DD/MM/YYYY") : t("no_information")}</span>
            </div>
          </div>
          <div className="flex gap-5 items-center text-gray-500">
            <div className="flex gap-1 items-center">
              <IconBase size={16} color={Colors.gray[500]} icon="bed" />
              <div> <span className="">{t("no_information")}</span></div>
            </div>
            {item?.sections && item?.sections?.length > 0 ?
              <DropdownListMiningSection data={item.sections} key={item?.id} /> :
              <span>{t('no_mining')}</span>}
          </div>
        </div>
        <div className="w-1/3 h-full flex flex-col gap-2">
          <span className="text-lxs text-gray-500">{t('approver')} ({item?.approvals?.length || 0})</span>
          <div className="flex gap-3 items-center">
            {item.approvals?.map((el, index) => (
              <AvatarApprove item={el} key={index} />
            ))}
          </div>
        </div>
      </div>
    </div>
  </div>)
})
