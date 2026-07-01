import { Tooltip } from "antd";
import classNames from "classnames";
import { getColorFromId } from "core-common";
import { ProjectCluesModel } from "core-model";
import { useCreateProjectRealEstateContext } from "core-modules";
import { PROJECT_COMPANY_SPONSOR_TYPE } from "core-server";
import { observer } from "mobx-react";
import { useTranslation } from "react-i18next";
import { DropdownSelectContactCustomer } from "src/based/containers/dropdown-select-contact-customer";
import { DropdownSelectInvestor } from "src/based/containers/dropdown-select-investor";
import { DropdownSelectUserProject } from "src/based/containers/dropdown-select-user-project";
import { v4 } from "uuid";
import { Colors } from "web-assets";
import { IconBase, ImageView } from "web-components";
import { DropdownSelectProjectCompanySponsor } from "../dropdown-select-project-company-sponsor";

interface IProps {
}



export const ContentCreateProjectDetailStep1 = observer(({ }: IProps) => {
  const [t] = useTranslation("real_estate", { keyPrefix: "detail" });
  const { data } = useCreateProjectRealEstateContext()
  const dataInformationDetail = [
    {
      id: 1,
      label: 'financial_sponsors',
      input: <DropdownSelectInvestor
        placeholder={t('enter_financial_sponsor_unit')}
        key={1}
        onSelect={value => {
          data.financial_supports = [...data.financial_supports, value]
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
          data.contractors = [...data.contractors, value]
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
          data.supervision_consulting_units = [...data.supervision_consulting_units, value]
        }}
        showButtonAdd={data?.supervision_consulting_units?.length > 0}
        type={PROJECT_COMPANY_SPONSOR_TYPE.SUPERVISION_CONSULTING_UNIT}
        exclude_ids={data?.supervision_consulting_units?.map(item => Number(item.id))}
      />,
      data: data?.supervision_consulting_units
    },
    {
      id: 4,
      label: 'planning_consultings',
      input: <DropdownSelectInvestor
        placeholder={t('enter_planning_consultings')}
        key={4}
        onSelect={value => {
          data.planning_consultings = [...data.planning_consultings, value]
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
          data.construction_designs = [...data.construction_designs, value]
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
          data.landscape_designs = [...data.landscape_designs, value]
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
          data.distribution_managements = [...data.distribution_managements, value]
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
          data.building_managements = [...data.building_managements, value]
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
          data.distribution_units = [...data.distribution_units, value]
        }}
        showButtonAdd={data?.distribution_units?.length > 0}
        type={PROJECT_COMPANY_SPONSOR_TYPE.DISTRIBUTION_UNIT}
        exclude_ids={data?.distribution_units?.map(item => Number(item.id))}
      />,
      data: data?.distribution_units
    },
  ]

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


  const onSelectProjectClues = (key, item: any) => {
    const newData = new ProjectCluesModel()
    newData.lead_id = key === 1 ? item.id : undefined; // Key  === 1 là chọn từ Contact
    newData.customer_id = key === 2 ? item.id : undefined; // Key  === 2 là chọn từ Customer
    newData.fullname = item.fullname;
    newData.phone_number = item.phone_list?.[0];
    data.project_clues = [...data.project_clues, newData]
  }

  return (<>
    <div className="flex flex-col gap-2 p-3">
      <span className="text-llg font-medium text-gray-900">{t('the_focal_point_works')}</span>
      <div className="flex flex-col">
        <div className="flex items-start gap-2">
          <div className="w-[150px] flex-none justify-end flex items-center gap-1">
            <Tooltip
              title={<span className="text-gray-700">{t('is_a_system_employee')}</span>}
              placement="bottomLeft"
              color={Colors.white}
              overlayStyle={{ color: 'black' }}
            >
              <div className="text-gray-500 flex items-center justify-center hover:text-blue-400">
                <IconBase icon="infor-outline" size={16} color="currentColor" />
              </div>
            </Tooltip>
            <span >{t('in_charge_of_the_project')}:</span>
          </div>
          {data?.project_managers?.length === 0 && <div className="flex-none w-[685px]">
            <DropdownSelectUserProject
              placeholder={t('enter_in_charge_of_the_project')!}
              showButtonAdd={false}
              key={1}
              onSelect={value => onSelectItem('project_managers', value)}
              exclude_ids={data?.project_managers?.map(item => Number(item.id))}
            />
          </div>}

        </div>
        {data?.project_managers?.length > 0 &&
          <div className="flex flex-col gap-1 text-lmd ml-[54px]">
            {data?.project_managers?.map((item, index) => (
              <div key={index} className="h-[60px] flex items-center justify-between gap-2 group2 border-b border-gray-100">
                <div className="flex items-center gap-2">
                  {item.avatar_image_id ? <ImageView
                    id={item.avatar_image_id}
                    className="w-10 h-10 border rounded-full"
                  />
                    :
                    <div style={{ background: getColorFromId(item.id!) }}
                      className="w-10 h-10 text-[28px] leading-[36px] font-medium border rounded-full flex flex-row items-center justify-center text-white"
                    >
                      {item.fullname?.charAt(0)?.toUpperCase()}
                    </div>
                  }
                  <div className="flex flex-col gap-1">
                    <span className="text-lmd text-gray-900 font-medium">{item?.fullname}</span>
                    <span className="text-gray-500">{item?.phone_number}</span>
                  </div>
                </div>
                <button
                  onClick={() => onRemoveItem('project_managers', item)}
                  className={classNames("h-7 w-7 flex-none rounded-full text-gray-500 hover:bg-gray-50 hover:text-red-300 group2-hover:visible invisible")}>
                  <IconBase icon="delete-outline" size={16} color={"currentColor"} />
                </button>
              </div>
            ))}
          </div>}
        {data?.project_managers?.length > 0 &&
          <div className="flex-none w-[685px] mt-2 ml-[54px]">
            <DropdownSelectUserProject
              placeholder={t('enter_in_charge_of_the_project')!}
              showButtonAdd={true}
              key={2}
              onSelect={value => onSelectItem('project_managers', value)}
              exclude_ids={data?.project_managers?.map(item => Number(item.id))}
            />
          </div>
        }
      </div>
      <div className="flex flex-col gap-1.5 pt-1">
        <div className="flex items-start gap-2">
          <div className="w-[150px] flex-none justify-end flex items-center gap-1">
            <Tooltip
              title={<span className="text-gray-700">{t('floor_staff_development_staff_and_building_management')}</span>}
              placement="bottomLeft"
              color={Colors.white}
              overlayStyle={{ color: 'black' }}
            >
              <div className="text-gray-500 flex items-center justify-center hover:text-blue-400">
                <IconBase icon="infor-outline" size={16} color="currentColor" />
              </div>
            </Tooltip>
            <span >{t('project_focal_point')}:</span>
          </div>
          {data?.project_clues?.length === 0 && <div className="flex-none w-[685px]">
            <DropdownSelectContactCustomer
              placeholder={t('enter_project_focal_point')}
              showButtonAdd={false}
              key={1}
              onSelect={(key, value) => onSelectProjectClues(key, value)}
              exclude_ids={data?.project_clues?.join(',')}
            />
          </div>}
        </div>
        {data?.project_clues?.length > 0 &&
          <div className="flex flex-col gap-1 text-lmd ml-[54px]">
            {data?.project_clues?.map((item, index) => (
              <div key={index} className="h-[60px] flex items-center justify-between gap-2 group2 border-b border-gray-100">
                <div className="flex items-center gap-2">
                  <div style={{ background: getColorFromId(item?.customer_id || item?.lead_id || Number(v4())) }}
                    className="w-10 h-10 text-[28px] leading-[36px] font-medium rounded-full flex flex-row items-center justify-center text-white"
                  >
                    {item?.fullname?.charAt(0)?.toUpperCase()}
                  </div>
                  <div className="flex flex-col gap-1">
                    <div className="flex gap-2">
                      <span className="font-medium">{item?.fullname}</span>
                      <span className="border-r border-gray-200"></span>
                      <span className="text-gray-500">{item?.phone_number || t('no_information_phone_number')}</span>
                    </div>
                    <div className="text-start text-gray-500 uppercase">
                      {t('no_information_company')}
                    </div>
                  </div>
                </div>
                <div className="flex items-center gap-5">
                  <div className="flex items-center gap-2">
                    <span className="flex-none">{t('clue_of')}:</span>
                    <div className="w-[200px]">
                      <DropdownSelectProjectCompanySponsor
                        placeholder={t('select_unit')}
                        onSelect={value => item.project_role_type = value.id}
                        value={item.project_role_type}
                      />
                    </div>
                  </div>
                  <button
                    onClick={() => onRemoveItem('project_clues', item)}
                    className={classNames("h-7 w-7 flex-none rounded-full text-gray-500 hover:bg-gray-50 hover:text-red-300 group2-hover:visible invisible")}>
                    <IconBase icon="delete-outline" size={16} color={"currentColor"} />
                  </button>
                </div>
              </div>

            ))}
          </div>}
        {data?.project_clues?.length > 0 &&
          <div className="flex-none w-[685px] mt-2 ml-[54px]">
            <DropdownSelectContactCustomer
              placeholder={t('enter_project_focal_point')}
              showButtonAdd={true}
              onSelect={(key, value) => {
                onSelectProjectClues(key, value)
              }}
              exclude_ids={data?.project_clues?.join(',')}
            />
          </div>}
      </div>
    </div >

    <div className="flex flex-col p-3 text-lmd">
      <span className="text-llg font-medium text-gray-900 mb-2">{t('detail_information_project')}</span>
      {dataInformationDetail?.map(item => (
        <div key={item.id} className="">
          <div className="flex item-start gap-2">
            <div className="w-[150px] flex-none justify-end flex items-center gap-1">
              {t(item?.label)}:
            </div>
            <div className=" w-[685px]">
              {item?.data && item?.data?.length === 0 && item?.input}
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
    <div className="flex flex-col gap-2 p-3">
      <span className="text-llg font-medium text-gray-900">{t('property')}</span>
      <div className="flex item-center gap-2">
        <div className="w-[150px] flex-none justify-end flex items-center gap-1">
          {t('property_in_project')}:
        </div>
        <span>Property</span>
      </div>
    </div>

  </>)
})
