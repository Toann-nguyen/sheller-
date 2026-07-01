import { observer } from "mobx-react";
import { useTranslation } from "react-i18next";
import { LabelItemProjectDetail } from "src/modules/real-estate/components/project-real-estate/project-detail/label-item-project-detail";

export const DetailInformationProjectComponent = observer(() => {
  const [t] = useTranslation('real_estate', { keyPrefix: 'detail' });

  const dataLabel = [
    {
      id: 1,
      label: t('financial_sponsor_unit'),
      value: 'OWS Việt Nam'
    },
    {
      id: 2,
      label: t('construction_contractor'),
      value: 'OWS Việt Nam'
    },
    {
      id: 3,
      label: t('supervision_consulting_unit'),
      value: 'OWS Việt Nam'
    },
    {
      id: 4,
      label: t('planning_consulting'),
      value: 'OWS Việt Nam'
    },
    {
      id: 5,
      label: t('project_design'),
      value: 'OWS Việt Nam'
    },
    {
      id: 6,
      label: t('landscape_design'),
      value: 'OWS Việt Nam'
    },
    {
      id: 7,
      label: t('distribution_and_management'),
      value: 'OWS Việt Nam'
    },
    {
      id: 8,
      label: t('building_management'),
      value: 'OWS Việt Nam'
    },
    {
      id: 9,
      label: t('distribution_unit'),
      value: 'OWS Việt Nam'
    },
  ]
  return <div className="w-full text-lmd text-gray-700">
    <LabelItemProjectDetail
      icon={"infor-outline"}
      label={'detail_information_project'}
    />
    <div className="flex flex-col gap-2.5 p-3">
      {dataLabel?.map((item, index) => (
        <div key={index}>{item?.label}: {item?.value}</div>
      ))}
    </div>
  </div>
})
