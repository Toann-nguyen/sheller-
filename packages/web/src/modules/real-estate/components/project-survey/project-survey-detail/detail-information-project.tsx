import classNames from "classnames";
import { CompanyDetailSurveyResultModel } from "core-model";
import { KEY_PERSONAL_SERVICE, PROJECT_COMPANY_SPONSOR_TYPE } from "core-server";
import { observer } from "mobx-react";
import { useTranslation } from "react-i18next";
import { DropdownSelectInvestor } from "src/based/containers/dropdown-select-investor";
import { LabelProjectSurveyDetail } from "src/modules/real-estate/components/project-survey/project-survey-detail/label-project-survey-detail";
import { hideLoading } from "web-common";
import { CollapseExtend, IconBase } from "web-components";

interface IProps {
  data: CompanyDetailSurveyResultModel;
  isUpdate?: boolean;
  checkShowContent: (key: string) => boolean;
}

export const DetailInformationProject = observer(({ data = new CompanyDetailSurveyResultModel(), isUpdate, checkShowContent }: IProps) => {
  const [t, i18n, ready] = useTranslation('real_estate', { keyPrefix: 'detail' });

  const dataInformationDetail = [
    {
      id: 1,
      label: 'financial_sponsors',
      input: <DropdownSelectInvestor
        placeholder={t('enter_financial_sponsor_unit')}
        key={1}
        onSelect={value => {
          data.financial_supports = [...data?.financial_supports || [], value]
        }}
        showButtonAdd={data?.financial_supports?.length > 0}
        type={PROJECT_COMPANY_SPONSOR_TYPE.INVESTOR}
        exclude_ids={data?.financial_supports?.map(item => Number(item.id))}
      />,
      data: data?.financial_supports
    },
    {
      id: 2,
      label: 'construction_contractors',
      input: <DropdownSelectInvestor
        placeholder={t('enter_construction_contractors')}
        key={2}
        onSelect={value => {
          data.contractors = [...data?.contractors || [], value]
        }}
        showButtonAdd={data?.contractors?.length > 0}
        type={PROJECT_COMPANY_SPONSOR_TYPE.CONSTRUCTION_CONTRACTOR}
        exclude_ids={data?.contractors?.map(item => Number(item.id))}
      />,
      data: data?.contractors
    },
    {
      id: 3,
      label: 'supervision_consulting_units',
      input: <DropdownSelectInvestor
        placeholder={t('enter_supervision_consulting_units')}
        key={3}
        onSelect={value => {
          data.supervision_consultings = [...data?.supervision_consultings || [], value]
        }}
        showButtonAdd={data?.supervision_consultings?.length > 0}
        type={PROJECT_COMPANY_SPONSOR_TYPE.SUPERVISION_CONSULTING_UNIT}
        exclude_ids={data?.supervision_consultings?.map(item => Number(item.id))}
      />,
      data: data?.supervision_consultings
    },
    {
      id: 4,
      label: 'planning_consultings',
      input: <DropdownSelectInvestor
        placeholder={t('enter_planning_consultings')}
        key={4}
        onSelect={value => {
          data.planning_consultings = [...data?.planning_consultings || [], value]
        }}
        showButtonAdd={data?.planning_consultings?.length > 0}
        type={PROJECT_COMPANY_SPONSOR_TYPE.PLANNING_CONSULTING}
        exclude_ids={data?.planning_consultings?.map(item => Number(item.id))}
      />,
      data: data?.planning_consultings
    },
    {
      id: 5,
      label: 'project_designs',
      input: <DropdownSelectInvestor
        placeholder={t('enter_project_designs')}
        key={5}
        onSelect={value => {
          data.construction_designs = [...data?.construction_designs || [], value]
        }}
        showButtonAdd={data?.construction_designs?.length > 0}
        type={PROJECT_COMPANY_SPONSOR_TYPE.PROJECT_DESIGN}
        exclude_ids={data?.construction_designs?.map(item => Number(item.id))}
      />,
      data: data?.construction_designs
    },
    {
      id: 6,
      label: 'landscape_designs',
      input: <DropdownSelectInvestor
        placeholder={t('enter_landscape_designs')}
        key={6}
        onSelect={value => {
          data.landscape_designs = [...data?.landscape_designs || [], value]
        }}
        showButtonAdd={data?.landscape_designs?.length > 0}
        type={PROJECT_COMPANY_SPONSOR_TYPE.LANDSCAPE_DESIGN}
        exclude_ids={data?.landscape_designs?.map(item => Number(item.id))}
      />,
      data: data?.landscape_designs
    },
    {
      id: 7,
      label: 'distribution_managements',
      input: <DropdownSelectInvestor
        placeholder={t('enter_distribution_and_management')}
        key={7}
        onSelect={value => {
          data.distribution_managements = [...data?.distribution_managements || [], value]
        }}
        showButtonAdd={data?.distribution_managements?.length > 0}
        type={PROJECT_COMPANY_SPONSOR_TYPE.DISTRIBUTION_MANAGEMENT}
        exclude_ids={data?.distribution_managements?.map(item => Number(item.id))}
      />,
      data: data?.distribution_managements
    },
    {
      id: 8,
      label: 'project_managements',
      input: <DropdownSelectInvestor
        placeholder={t('enter_building_management')}
        key={8}
        onSelect={value => {
          data.building_managements = [...data?.building_managements || [], value]
        }}
        showButtonAdd={data?.building_managements?.length > 0}
        type={PROJECT_COMPANY_SPONSOR_TYPE.BUILDING_MANAGEMENT}
        exclude_ids={data?.building_managements?.map(item => Number(item.id))}
      />,
      data: data?.building_managements
    },
    {
      id: 9,
      label: 'distribution_units',
      input: <DropdownSelectInvestor
        placeholder={t('enter_distribution_unit')}
        key={9}
        onSelect={value => {
          data.distribution_units = [...data?.distribution_units || [], value]
        }}
        showButtonAdd={data?.distribution_units?.length > 0}
        type={PROJECT_COMPANY_SPONSOR_TYPE.DISTRIBUTION_UNIT}
        exclude_ids={data?.distribution_units?.map(item => Number(item.id))}
      />,
      data: data?.distribution_units
    },
  ]

  hideLoading()

  const onSelectItem = (keyword: string, item: any) => {
    if (data[keyword]) {
      data[keyword] = [...data[keyword], item]
    }
  }

  const onRemoveItem = (keyword: string, item: any) => {
    if (data[keyword]) {
      data[keyword] = data[keyword].filter((i: any) => i.id !== item.id)
    }
  }

  return <div className="flex flex-col gap-2 px-1.5 text-lmd text-gray-700">
    <div className="w-full flex px-1.5">
      <LabelProjectSurveyDetail label={`1.6. ${t("detail_information_project")}`} labelKey={KEY_PERSONAL_SERVICE.DETAIL_INFO} />
    </div>
    <CollapseExtend isOpen={checkShowContent(KEY_PERSONAL_SERVICE.DETAIL_INFO)}>
      <div className="flex flex-col gap-2 px-1.5 text-md">
        {dataInformationDetail?.map(item => (
          <div key={item.id} className="">
            <div className="flex item-start gap-2">
              <div className="w-[150px] flex-none justify-end flex items-center gap-1">
                {t(item?.label)}:
              </div>
              <div className=" w-[685px]">
                {(!item?.data || (item?.data && item?.data?.length === 0)) && item?.input}
              </div>
            </div>
            <div className="flex flex-col gap-1 text-lmd ml-[150px]">
              {item?.data?.map((it, idx) => (
                <div key={idx} className="h-[60px] flex items-center justify-between gap-2 group2 border-b border-gray-100">
                  <div className="flex flex-col gap-1">
                    <span className="text-gray-900 font-medium uppercase">{it.short_name}</span>
                    <div className="text-gray-700 uppercase">{it?.tax_code} - {it?.name}</div>
                  </div>
                  <button
                    onClick={() => onRemoveItem(item?.label, it)}
                    className={classNames("h-7 w-7 flex-none rounded-full text-gray-500 hover:bg-gray-50 hover:text-red-300 group2-hover:visible invisible")}>
                    <IconBase icon="delete-outline" size={16} color={"currentColor"} />
                  </button>
                </div>
              ))}
            </div>
            <div className="flex-none w-[685px] mt-2 ml-[150px]">
              {item?.data && item?.data?.length > 0 && item?.input}
            </div>
          </div>
        ))}
      </div>
    </CollapseExtend>
  </div>
})
