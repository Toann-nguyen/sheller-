import { dataRentalPurposeProject } from "core-assets";
import { useCreateProjectRealEstateContext } from "core-modules";
import { observer } from "mobx-react";
import moment from "moment";
import { useTranslation } from "react-i18next";
import { ContentCreateProjectDetailStep1 } from "src/modules/real-estate/containers/project-real-estate/create-project/content-create-project-detail-step/step1";
import { ContentCreateProjectDetailStep2 } from "src/modules/real-estate/containers/project-real-estate/create-project/content-create-project-detail-step/step2";
import { ContentCreateProjectDetailStep3 } from "src/modules/real-estate/containers/project-real-estate/create-project/content-create-project-detail-step/step3";
import { StepTrackbarCreateProject } from "src/modules/real-estate/containers/project-real-estate/create-project/step-trackbar-create-project";
import { IconBase, ImageView } from "web-components";

interface IProps {
  step?: number;
  setStep: (value: number) => void;
}

export const ContentCreateProjectDetailContainer = observer(({ step, setStep }: IProps) => {
  const [t] = useTranslation("real_estate", { keyPrefix: "detail" });
  const { data } = useCreateProjectRealEstateContext()

  const convertLabelRentalPurposeProject = (rental_purpose: number[]) => {
    if (rental_purpose?.length > 0) {
      const selectedNames = dataRentalPurposeProject
        .filter(purpose => rental_purpose.includes(purpose.id))
        .map(purpose => t(purpose.label));

      return selectedNames?.join(', ')
    }
    return t('no_information')
  }
  return <div className="text-lmd text-gray-700">
    <div className="p-3 flex gap-3 border-b border-gray-100">
      {data?.image_ids && data?.image_ids?.length > 0 ?
        <div className="w-[143px] h-[80px] flex-none">
          <ImageView id={data?.image_ids?.[0]} className="object-cover w-full h-full rounded-[2px]" />
        </div>
        :
        <div className="w-[143px] h-[80px] flex-noneobject-cover flex justify-center items-center p-3 border border-gray-100">
          <img src={'/images/logo.png'} />
        </div>
      }
      <div className="w-full flex flex-col gap-1">
        <div className="w-full flex items-start justify-between">
          <span className="text-llg font-medium text-gray-900">{data?.name}</span>
          <StepTrackbarCreateProject step={step} />
        </div>
        <div className="w-full flex items-center justify-between gap-x-4 pt-1">
          <div className="flex items-center gap-1">
            <IconBase icon="location-outline" size={16} color="currentColor" />
            <span className="flex-none">{t('address')}:</span>
            <span>{data?.province ? `${data?.address}, ${data?.ward}, ${data?.district}, ${data?.province}` : t("no_information_address")}</span>
          </div>
          <IconBase icon="penthouse-outline" size={16} color="currentColor" />
        </div>
        <div className="grid grid-cols-5">
          <div className="col-span-2 flex flex-col gap-1">
            <div className="flex items-start gap-1">
              <IconBase icon="target-outline" size={16} color="currentColor" />
              <span className="flex-none">{t('rental_purpose')}:</span>
              <span>{convertLabelRentalPurposeProject(data?.rental_purpose || [])}</span>
            </div>
            <div className="flex items-start gap-1">
              <IconBase icon="profile-outline" size={16} color="currentColor" />
              <span className="flex-none">{t('invester')}:</span>
              <span>{data?.investors?.[0]?.name}</span>
            </div>
          </div>
          <div className="col-span-2 flex flex-col gap-1">
            <div className="flex items-start gap-1">
              <IconBase icon="company-outline" size={16} color="currentColor" />
              <span className="flex-none">{t('development_unit')}:</span>
              <span>{data?.development_units?.[0]?.name}</span>
            </div>
            <div className="flex items-start gap-1">
              <IconBase icon="company-outline" size={16} color="currentColor" />
              <span className="flex-none">{t('distribution_unit')}:</span>
              <span>{data?.distribution_units?.[0]?.name}</span>
            </div>
          </div>
          <div className="flex justify-end items-end text-[12px] leading-[16px] text-gray-500 italic">
            <span>{t('last_update')}: {moment(data?.created_at)?.format("DD/MM/YYYY")}</span>
          </div>
        </div>
      </div>
    </div>
    <div className="w-full h-full min-h-0 overflow-y-auto">
      {step === 1 && <ContentCreateProjectDetailStep1 />}
      {step === 2 && <ContentCreateProjectDetailStep2 />}
      {step === 3 && <ContentCreateProjectDetailStep3 />}
    </div>
  </div>
})
