import classNames from "classnames";
import { dataRentalPurposeProject } from "core-assets";
import { PropCompanyModel } from "core-model";
import { useCreateProjectRealEstateContext } from "core-modules";
import { PROJECT_COMPANY_SPONSOR_TYPE } from "core-server";
import { observer } from "mobx-react";
import { useReducer } from "react";
import { useTranslation } from "react-i18next";
import { DropdownSelectInvestor } from "src/based/containers/dropdown-select-investor";
import { UploadImagesProject } from "src/modules/real-estate/containers/upload-images-project";
import { CheckBox, IconBase, InputEditing } from "web-components";
import { SelectCityDistrictWard } from "web-container";
import { CreateProjectListCategories } from "./create-project-list-categories";

export const ContentCreateProjectContainer = observer(() => {
  const [t] = useTranslation("real_estate", { keyPrefix: "detail" });
  const [_, forceUpdate] = useReducer(x => x + 1, 0)
  const { data, dataCategories } = useCreateProjectRealEstateContext()


  const onSelectPropsCompany = (keyword: string, value: PropCompanyModel) => {
    if (data) {
      data[keyword] = [...data[keyword], value]
    }
  }

  const onRemoveItemPropsCompany = (label: string, id: number) => {
    if (data) {
      data[label] = data[label].filter(it => it.id !== id)
    }
  }

  const onSelectCategories = (id: number) => {
    if (data) {
      if (data.category_ids?.includes(id)) {
        data.category_ids = data.category_ids.filter(it => it !== id)
      } else {
        data.category_ids?.push(id)
      }
    }
  }

  return <div className="flex flex-col p-3 text-md text-gray-900 gap-3">
    <UploadImagesProject classNames="h-[272px]" />
    <div className="flex flex-col w-[700px] flex-none gap-1.5">
      <div className="flex gap-2">
        <span className="w-[110px] flex-none text-end">{t('project_name')}:</span>
        <div className="w-full flex flex-col gap-0.5">
          <InputEditing
            placeholder={t('enter_project_name')!}
            className="placeholder:text-gray-500"
            value={data?.name}
            onChange={value => data.name = value}
          />
          {data?.err_name && <span className="text-lxs text-red-300">{t(data?.err_name)}</span>}
        </div>
      </div>
      <div className="flex gap-2 items-center">
        <span className="w-[110px] flex-none text-end">
        </span>
        <CreateProjectListCategories
          data={data.category_ids || []}
          onSelect={onSelectCategories}
          isUpdate={true}
        />
      </div>
      <div className="flex gap-2 items-center">
        <span className="w-[110px] flex-none text-end">{t('address')}:</span>
        <InputEditing
          placeholder={t('enter_address')!}
          value={data?.address}
          onChange={value => data!.address = value}
          className="placeholder:text-gray-500"
        />
      </div>
      <div className="flex gap-2 items-center">
        <span className="w-[110px] flex-none text-end"></span>
        <SelectCityDistrictWard
          placeholder={t("enter_address2")!}
          onSelect={(province, district, ward) => {
            data!.district = district.name
            data!.province = province.name
            data!.ward = ward.name
            data!.district_gso_id = district.gso_id
            data!.province_gso_id = province.gso_id
            data!.ward_gso_id = ward.gso_id
            forceUpdate();
          }}
          provinceProps={data?.province}
          districtProps={data?.district}
          wardProps={data?.ward}
          displayValue={data?.ward ? `${data?.ward}, ${data?.district}, ${data?.province}` : undefined}
        />
      </div>
      <div className="flex gap-2 items-center">
        <span className="w-[110px] flex-none text-end">{t("rental_purpose")}:</span>
        <div className="flex gap-4">
          {dataRentalPurposeProject?.map((item, idx) => (
            <CheckBox
              key={idx}
              size="md"
              label={t(item?.label)}
              checked={data?.rental_purpose?.includes(item.id)}
              onChange={() => {
                if (data?.rental_purpose?.includes(item.id)) {
                  data.rental_purpose = data?.rental_purpose?.filter(it => it !== item.id)
                } else {
                  data?.rental_purpose?.push(item.id)
                }
              }}
              primary={true}
            />
          ))}
        </div>
      </div>
      <div className="w-full flex flex-col gap-1">
        <div className="flex gap-2 items-start">
          <span className="w-[110px] flex-none text-end">{t("invester")}:</span>
          {data?.investors?.length === 0 && <DropdownSelectInvestor
            placeholder={t('enter_investor')}
            onSelect={value => onSelectPropsCompany("investors", value)}
            key={1}
            type={PROJECT_COMPANY_SPONSOR_TYPE.INVESTOR}
            exclude_ids={data?.investors?.map(it => Number(it.id))}
          />}
        </div>
        {data?.investors && data?.investors?.length > 0 &&
          <div className="w-full flex gap-2 items-start">
            <span className="w-[110px] flex-none text-end invisible">{t("invester")}:</span>
            <div className="w-full flex flex-col gap-1 text-lmd">
              {data?.investors?.map((it, idx) => (
                <div key={idx} className="h-[60px] w-full flex items-center justify-between gap-2 group2 border-b border-gray-100">
                  <div className="flex flex-col gap-1">
                    <span className="text-gray-900 font-medium uppercase">{it.short_name}</span>
                    <div className="text-gray-700 uppercase">{it?.tax_code} - {it?.name}</div>
                  </div>
                  <button
                    onClick={() => it.id !== undefined && onRemoveItemPropsCompany("investors", it.id)}
                    className={classNames("h-7 w-7 flex-none rounded-full text-gray-500 hover:bg-gray-50 hover:text-red-300 group2-hover:visible invisible")}>
                    <IconBase icon="delete-outline" size={16} color={"currentColor"} />
                  </button>
                </div>
              ))}
              {data?.investors?.length > 0 && <DropdownSelectInvestor
                placeholder={t('enter_investor')}
                onSelect={value => onSelectPropsCompany("investors", value)}
                key={1}
                type={PROJECT_COMPANY_SPONSOR_TYPE.INVESTOR}
                showButtonAdd={data?.investors?.length > 0}
                exclude_ids={data?.investors?.map(it => Number(it.id))}
              />}
            </div>
          </div>
        }
      </div>
      <div className="w-full flex flex-col gap-1">
        <div className="flex gap-2 items-start">
          <span className="w-[110px] flex-none text-end">{t("development_unit")}:</span>
          {data?.development_units?.length === 0 && <DropdownSelectInvestor
            placeholder={t('enter_development_unit')}
            onSelect={value => onSelectPropsCompany("development_units", value)}
            key={2}
            type={PROJECT_COMPANY_SPONSOR_TYPE.DEVELOPMENT_UNIT}
            exclude_ids={data?.development_units?.map(it => Number(it.id))}
          />}
        </div>
        {data?.development_units && data?.development_units?.length > 0 &&
          <div className="w-full flex gap-2 items-start">
            <span className="w-[110px] flex-none text-end invisible">{t("development_unit")}:</span>
            <div className="w-full flex flex-col gap-1 text-lmd">
              {data?.development_units?.map((it, idx) => (
                <div key={idx} className="h-[60px] w-full flex items-center justify-between gap-2 group2 border-b border-gray-100">
                  <div className="flex flex-col gap-1">
                    <span className="text-gray-900 font-medium uppercase">{it.short_name}</span>
                    <div className="text-gray-700 uppercase">{it?.tax_code} - {it?.name}</div>
                  </div>
                  <button
                    onClick={() => it.id !== undefined && onRemoveItemPropsCompany("development_units", it.id)}
                    className={classNames("h-7 w-7 flex-none rounded-full text-gray-500 hover:bg-gray-50 hover:text-red-300 group2-hover:visible invisible")}>
                    <IconBase icon="delete-outline" size={16} color={"currentColor"} />
                  </button>
                </div>
              ))}
              {data?.development_units?.length > 0 && <DropdownSelectInvestor
                placeholder={t('enter_development_unit')}
                onSelect={value => onSelectPropsCompany("development_units", value)}
                key={1}
                type={PROJECT_COMPANY_SPONSOR_TYPE.DEVELOPMENT_UNIT}
                showButtonAdd={data?.development_units?.length > 0}
                exclude_ids={data?.development_units?.map(it => Number(it.id))}
              />}
            </div>
          </div>
        }
      </div>
    </div>

  </div>
})
