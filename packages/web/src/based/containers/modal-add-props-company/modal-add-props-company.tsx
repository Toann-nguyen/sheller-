import { Modal } from "antd";
import { useCreatePropsCompanyContext } from "core-modules";
import { PROJECT_COMPANY_SPONSOR_TYPE } from "core-server";
import { observer } from "mobx-react";
import { useReducer } from "react";
import { useTranslation } from "react-i18next";
import { SelectCityDistrictWard } from "src/based/containers/select-adress-city-district-ward";
import { Colors } from "web-assets";
import { hideLoading, showLoading } from "web-common";
import { ButtonBase, IconBase, InputEditing, Toast } from "web-components";
import './modal-add-props-company.css';
interface IProps {
  isOpenModal?: boolean;
  setOpenModal: (value: boolean) => void;
  type: PROJECT_COMPANY_SPONSOR_TYPE;
}

export const ModalAddPropsCompany = observer(({ isOpenModal, setOpenModal, type }: IProps) => {
  const [t] = useTranslation("real_estate", { keyPrefix: "detail" });
  const [_, forceUpdate] = useReducer(x => x + 1, 0)
  const { data, onClear, onCreate, onValidate } = useCreatePropsCompanyContext()
  const renderLabelAdd = () => {
    switch (type) {
      case PROJECT_COMPANY_SPONSOR_TYPE.INVESTOR:
        return t('add_investor')
      case PROJECT_COMPANY_SPONSOR_TYPE.DEVELOPMENT_UNIT:
        return t('add_developers')
      case PROJECT_COMPANY_SPONSOR_TYPE.DISTRIBUTION_UNIT:
        return t('add_distributors')
      case PROJECT_COMPANY_SPONSOR_TYPE.FINANCIAL_SPONSOR_UNIT:
        return t('add_financial_sponsor')
      case PROJECT_COMPANY_SPONSOR_TYPE.CONSTRUCTION_CONTRACTOR:
        return t('add_construction_contractors')
      case PROJECT_COMPANY_SPONSOR_TYPE.SUPERVISION_CONSULTING_UNIT:
        return t('add_monitoring_cosulting')
      case PROJECT_COMPANY_SPONSOR_TYPE.PLANNING_CONSULTING:
        return t('add_planning_consulting')
      case PROJECT_COMPANY_SPONSOR_TYPE.PROJECT_DESIGN:
        return t('add_project_design')
      case PROJECT_COMPANY_SPONSOR_TYPE.LANDSCAPE_DESIGN:
        return t('add_landscape_design')
      case PROJECT_COMPANY_SPONSOR_TYPE.DISTRIBUTION_MANAGEMENT:
        return t('add_distribution_management')
      case PROJECT_COMPANY_SPONSOR_TYPE.BUILDING_MANAGEMENT:
        return t('add_building_management')
      default:
        return t('add_new')
    }
  }

  const onClose = () => {
    onClear()
    setOpenModal(false)
    // onRefresh()
  }

  const onCreatePropsCompany = async () => {
    try {
      let isValid = await onValidate();
      if (isValid) {
        showLoading()
        const rs = await onCreate(type, data);
        if (rs.status) {
          Toast(rs.message || "", "success")
          onClose()
        } else {
          Toast(rs.message || "", "error")
        }
        hideLoading()
      }

    } catch (error) {
      console.log(error)
    }
  }

  return <Modal
    closable={false}
    open={isOpenModal}
    footer={null}
    onCancel={() => {
      setOpenModal(false);
    }}
    className='modal-add-multitype-sponsor-project'
  >
    <div className='w-full h-full flex flex-col text-md' onClick={(e) => e.stopPropagation()}>
      <div className='flex-none h-[52px] w-full'>
        <div className='flex flex-row justify-between items-center h-full w-full border-b-[1px] px-4 border-gray-100'>
          <span className='text-llg text-black font-medium'>{renderLabelAdd()}</span>
          <button onClick={() => setOpenModal(false)}
          >
            <IconBase icon='close-outline' size={20} color={Colors.black} />
          </button>
        </div>
      </div>
      <div className="w-full h-full p-3 flex flex-col gap-1.5 text-md text-gray-700 overflow-y-auto">
        <div className="flex items-start gap-2">
          <span className="w-[110px] flex-none text-end">{t('business_organization')}:</span>
          <div className="w-full flex flex-col gap-0.5">
            <InputEditing
              className="placeholder:text-gray-500 h-5"
              placeholder={t("enter_name_business_organization")!}
              value={data?.name}
              onChange={(value) => data!.name = value}
            />
            {data?.error_name && <span className="text-red-300 text-lxs">{t(data.error_name)}</span>}
          </div>
        </div>
        <div className="flex items-start gap-2">
          <span className="w-[110px] flex-none text-end">{t('short_name')}:</span>
          <div className="w-full flex flex-col gap-0.5">
            <InputEditing
              className="placeholder:text-gray-500 h-5"
              placeholder={t("enter_short_name")!}
              value={data?.short_name}
              onChange={(value) => data!.short_name = value}
            />
            {data?.error_short_name && <span className="text-red-300 text-lxs">{t(data.error_short_name)}</span>}
          </div>
        </div>
        <div className="flex items-start gap-2">
          <span className="w-[110px] flex-none text-end">{t('tax_code')}:</span>
          <div className="w-full flex flex-col gap-0.5">
            <InputEditing
              className="placeholder:text-gray-500 h-5"
              placeholder={t("enter_tax_code")!}
              value={data?.tax_code}
              onChange={(value) => data!.tax_code = value}
            />
            {data?.error_tax_code && <span className="text-red-300 text-lxs">{t(data.error_tax_code)}</span>}
          </div>
        </div>
        <div className="flex items-center gap-5">
          <div className="flex items-center gap-2">
            <span className="w-[110px] flex-none text-end">{t('phone_number')}:</span>
            <InputEditing
              className="placeholder:text-gray-500 h-5"
              placeholder={t("enter_phone_number2")!}
              value={data?.phone_number}
              onChange={(value) => data!.phone_number = value}
            />
          </div>
          <div className="flex items-center gap-2">
            <span className="w-[110px] flex-none text-end">{t('fax')}:</span>
            <InputEditing
              className="placeholder:text-gray-500 h-5"
              placeholder={t("enter_fax")!}
              value={data?.fax}
              onChange={(value) => data!.fax = value}
            />
          </div>
        </div>
        <div className="flex items-center gap-2">
          <span className="w-[110px] flex-none text-end">{t('email')}:</span>
          <InputEditing
            className="placeholder:text-gray-500 h-5"
            placeholder={t("enter_email")!}
            value={data?.email}
            onChange={(value) => data!.email = value}
          />
        </div>
        <div className="flex items-center gap-2">
          <span className="w-[110px] flex-none text-end">{t('specific_address')}:</span>
          <InputEditing
            className="placeholder:text-gray-500 h-5"
            placeholder={t("enter_specific_address")!}
            value={data?.address}
            onChange={(value) => data!.address = value}
          />
        </div>
        <div className="flex items-center gap-2">
          <span className="w-[110px] flex-none text-end"></span>
          <SelectCityDistrictWard
            placeholder={t("enter_province")!}
            onSelect={(province, district, ward) => {
              if (data) {
                data.district = district.name;
                data.province = province.name
                data.ward = ward.name
                data.district_gso_id = district.gso_id
                data.province_gso_id = province.gso_id
                data.ward_gso_id = ward.gso_id
                forceUpdate();
              }
            }}
            provinceProps={data?.province}
            districtProps={data?.district}
            wardProps={data?.ward}
            displayValue={data?.province ? `${data?.ward} - ${data?.district} - ${data?.province}` : undefined}
          />
        </div>
        <div className="flex items-center gap-5">
          <div className="flex items-center gap-2">
            <span className="w-[110px] flex-none text-end">{t('represent')}:</span>
            <InputEditing
              className="placeholder:text-gray-500 h-5 flex-none"
              placeholder={t("enter_represent")!}
              value={data?.representative}
              onChange={(value) => data!.representative = value}
            />
          </div>
          <div className="flex items-center gap-2">
            <span className="w-[110px] flex-none text-end">{t('position2')}:</span>
            <InputEditing
              className="placeholder:text-gray-500 h-5"
              placeholder={t("enter_position2")!}
              value={data?.position}
              onChange={(value) => data!.position = value}
            />
          </div>
        </div>
      </div>

      <div className='flex-none h-[52px] w-full flex items-center justify-end space-x-2 px-4 border-t-[1px] border-gray-100'>
        <ButtonBase
          label={t('cancel') || ''}
          size='xs'
          onClick={() => setOpenModal(false)}
          className="rounded-sm"

        />
        <ButtonBase
          template='ActionBlue'
          size='xs'
          label={t('add_new') || ''}
          iconLeft="add-outline"
          className="rounded-sm"
          onClick={() => onCreatePropsCompany()}
        />
      </div>
    </div>

  </Modal>
})


