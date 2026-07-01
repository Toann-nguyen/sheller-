import { MiningApprosalModel } from "core-model";
import { PROPS_MINING_APPROSAL_STATUS } from "core-server";
import { observer } from "mobx-react";
import moment from "moment";
import { useMemo, useState } from "react";
import { useTranslation } from "react-i18next";
import { DropdownListMiningSection } from "src/based/containers/dropdown-list-mining-section";
import { ModalApprovalMiningContainer } from "src/modules/real-estate/containers/approval-mining/modal-approval-mining/modal-approval-mining";
import { Colors } from "web-assets";
import { IconBase } from "web-components";
import { AvatarApprove } from "./dropdown-avatar-approve";

interface IProps {
  item: MiningApprosalModel;
}

export const ApprovalMiningItemList = observer(({ item }: IProps) => {
  const [t] = useTranslation("real_estate", { keyPrefix: "list" });
  const [isOpenModalApprove, setOpenModalApprove] = useState(false)

  const dataFilter = [
    {
      id: PROPS_MINING_APPROSAL_STATUS.STATUS_APPROVAL,
      name: t('wait_for_approval'),
      color: Colors.yellow[100],
      colorText: Colors.yellow[400],
    },
    {
      id: PROPS_MINING_APPROSAL_STATUS.STATUS_APPROVAL_APPROVED,
      name: t('agree'),
      color: Colors.green[100],
      colorText: Colors.green[400],
    },
    {
      id: PROPS_MINING_APPROSAL_STATUS.STATUS_APPROVAL_REJECTED,
      name: t('refuse'),
      color: Colors.red[100],
      colorText: Colors.red[400],
    },
  ]


  let currentStatus = useMemo(() => {
    if (item.status) {
      return dataFilter.find(x => x.id == item.status)
    }
    return dataFilter[0]
  }, [item])


  const renderStatus = () => {
    return <div className="flex flex-row gap-2">
      <div
        className="py-0.5 px-2 rounded-full"
        style={{ backgroundColor: currentStatus?.color, color: currentStatus?.colorText }}
      >
        {currentStatus?.name}
      </div>
    </div>
  }

  const theFirstSection =item.sections?.[0]

  const renderIcon = (key) => {
    switch (key) {
      case 1:
        return <div className="w-4 h-3 flex items-center justify-center rounded-sm bg-green-100 text-green-500">
          <span className="text-[8px] leading-[8px] font-semibold">C</span>
        </div>
      case 2:
        return <div className="w-4 h-3 flex items-center justify-center rounded-sm bg-red-100 text-red-300">
          <span className="text-[8px] leading-[8px] font-semibold">R</span>
        </div>
      default:
        return undefined
    }
  }

  return (<div className="flex w-full pl-3 pr-1.5 py-1.5 h-[148px] bg-white flex-row gap-3 flex-none items-start text-lmd text-gray-700 hover:shadow-md ">
    <div className="w-full h-full flex flex-col">
      <div className="w-full flex flex-row justify-between">
        <div className="flex items-center gap-3 mt-1">
          <span className="text-llg text-gray-900 font-medium">
            #{item.code}
          </span>
          {renderStatus()}
        </div>
        <button
          onClick={() => (setOpenModalApprove(true))}
          className="w-7 h-7 flex items-center justify-center text-gray-500 hover:text-green-600 rounded-full hover:bg-gray-50">
          <IconBase icon="auction-outline" size={16} color="currentColor" />
        </button>
      </div>
      <div className="w-full h-full flex flex-row gap-4 text-lmd text-gray-700 mt-1">
        <div className="w-1/3 flex flex-col gap-1.5">
          <div className="flex gap-1">
            <IconBase icon="profile-outline" size={16} color={"currentColor"} />
            <span className="line-clamp-1">{t("proponent")}: {item.created_by_name}</span>
          </div>
          <div className="flex gap-1">
            <IconBase icon="vali-outline" size={16} color={"currentColor"} />
            <span className="line-clamp-1">{t("departments")}: Sản phẩm ?</span>
          </div>
          <div className="flex flex-col gap-1">
            <div className="flex gap-1">
              <IconBase icon="detail-3" size={16} color={"currentColor"} />
              <span className="line-clamp-1">{t("propose")}: {moment(item.created_at).format("DD/MM/YYYY")}</span>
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
          <span className="text-lxs text-gray-500">{t('approver')} (5)</span>
          <div className="flex gap-3 items-center">
            {item.approvals?.map((el, index) => (
              <AvatarApprove item={el} key={index} />
            ))}
          </div>
        </div>
      </div>
    </div>

    {isOpenModalApprove &&
      <ModalApprovalMiningContainer
        data={item}
        isOpenModal={isOpenModalApprove}
        setOpenModal={setOpenModalApprove}
      />
    }
  </div>)
})
