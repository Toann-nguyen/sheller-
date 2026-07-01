import { dataRentalPurposeProject } from "core-assets";
import { CreateMiningApprosalProvider, useProjectPropShareContext } from "core-modules";
import { useCoreStores } from "core-store";
import { observer } from "mobx-react";
import moment from "moment";
import { useMemo, useState } from "react";
import { useTranslation } from "react-i18next";
import { ListAvatarUser } from "src/modules/real-estate/components/project-survey/list-avatar-user";
import { SlideViewImageProject } from "src/modules/real-estate/components/slide-view-image-project";
import { ModalMiningProposalContainer } from "src/modules/real-estate/containers/modal-mining-proposal/modal-mining-proposal-container";
import { ButtonBase, IconBase } from "web-components";


export const GeneralInformationProjectComponent = observer(() => {
  const [t] = useTranslation("real_estate", { keyPrefix: "detail" });
  const { cacheStore, sessionStore } = useCoreStores()
  const { data } = useProjectPropShareContext();
  const [isOpenModal, setOpenModal] = useState(false);

  const projectCategory = useMemo(() => {
    return cacheStore.listProjectCategory.filter((item) => data?.category_ids?.includes(item.id))
  }, [cacheStore.listProjectCategory, data])

  const convertLabelRentalPurposeProject = (rental_purpose: number[]) => {
    if (rental_purpose?.length > 0) {
      const selectedNames = dataRentalPurposeProject
        .filter(purpose => rental_purpose.includes(purpose.id))
        .map(purpose => t(purpose.label));

      return selectedNames?.join(', ')
    }
    return t('no_information')
  }

  return (<div className="w-full p-3 flex gap-3 border-b border-gray-100 text-lmd text-gray-700">
    {/* <div className="w-[232px] h-[130px] flex-none relative">
      <ImageView src="/images/building.png" className="object-cover" />
    </div> */}
    <div className="w-[232px] flex-none">
      {data.image_ids.length > 0 ?
        <SlideViewImageProject images={data.image_ids}
          classNameItem="border hover:border-blue-300 bg-gray-100 w-[43px] h-[24px] flex-none object-cover"
          classNamePreview="w-[232px] h-[130px] flex-none object-cover border border-gray-100" />
        :
        <img src="/images/building.png" className="w-[232px] h-[130px] flex-none object-cover" />
      }
    </div>
    <div className="w-full flex flex-col justify-between">
      <div className="flex flex-col gap-1">
        <div className="flex items-center gap-3">
          <span className="text-llg text-gray-900 font-medium">
            ({data.code}) {data.name}
          </span>
          <div className="flex flex-row gap-2 flex-wrap">
            {projectCategory && projectCategory?.map(item => (
              <div key={item.id} className="px-1.5 py-0.5 flex items-center gap-1 text-lmd text-blue-400 bg-blue-50 rounded-full">
                <IconBase icon={item?.icon_name || "villa-outline"} size={16} color="currentColor" />
                <span>{item?.name}</span>
              </div>
            ))}
          </div>
        </div>
        <div className="flex gap-1">
          <IconBase icon="star-outline" size={16} color={"currentColor"} />
          <span className="line-clamp-1">{t("formality")}: {convertLabelRentalPurposeProject(data?.rental_purpose || [])}uê</span>
        </div>
        <div className="flex gap-1">
          <IconBase icon="profile-outline" size={16} color={"currentColor"} />
          <span className="line-clamp-1">{t("invester")}: {data.investors?.[0]?.name || t("no_information")}</span>
        </div>
        <div className="w-full flex justify-between">
          <div className="flex flex-col gap-1">
            <div className="flex gap-1">
              <IconBase icon="location-outline" size={16} color={"currentColor"} />
              <span className="line-clamp-1">{t("address")}: {data.address}</span>
            </div>
            <div className="flex gap-1">
              <div className="w-4 flex-none"></div>
              <span>{`${data?.address}, ${data?.ward}, ${data?.district}, ${data?.province}`}</span>
            </div>
          </div>
          <ButtonBase
            onClick={
              () => {
                setOpenModal(true)
              }
            }
            template="ActionOrangeOutline"
            size="xs"
            iconLeft="send-outline"
            label={t('mining_proposal')!}
            className="flex flex-none items-center rounded-sm"
          />
        </div>
      </div>
      <div className="w-full justify-end flex items-center gap-2">
        <span className="text-gray-500">{t('last_update')}: {moment(data.created_at).format("DD/MM/YYYY")}</span>
        <ListAvatarUser list={data.project_clues} />
        {/* <DropdownAvatarUser item={"K"} /> */}
        <div className="h-6 w-[1px] border-r border-gray-200"></div>
        <ListAvatarUser list={data.project_managers} />
      </div>
      <CreateMiningApprosalProvider>
        <ModalMiningProposalContainer
          item={data as any}
          isOpenModal={isOpenModal}
          setOpenModal={(value) => { setOpenModal(value) }}
        />
      </CreateMiningApprosalProvider>
    </div>
  </div>)
})


