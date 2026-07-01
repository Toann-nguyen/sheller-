import { UploadFileCase, useCreateLegalContext } from "core-modules";
import { CompanyAPI } from "core-server";
import { observer } from "mobx-react";
import moment from "moment";
import { useReducer } from "react";
import { useTranslation } from "react-i18next";
import { SelectCompanyContainer } from "src/modules/sale/containers/company/create-company/select-company-container";
import { hideLoading, showLoading, uploadProcessService } from "web-common";
import { ButtonBase, DatePickerAnt, RadioGroup, Toast, UploadSingleImage } from "web-components";
import { SelectCityDistrictWard } from "web-container";

interface Iprops {
}

export const CreateLegalRepresentative = observer(({ }: Iprops) => {
    const [t, i18n, ready] = useTranslation('general-setting', { keyPrefix: "store_config" });
    const { data, onValidate, onUpdate, onClear, setData } = useCreateLegalContext();
    const [_, forceUpdate] = useReducer(x => x + 1, 0)

    const readFile = (file) => {
        if (file) {
            let uc = new UploadFileCase(file, file.name);
            uploadProcessService.doJob(uc, true).then(async (resFile) => {
                if (resFile) {
                    data.image_ids = resFile.id;
                }
            })
        }
    }

    const onSelectCompany = (item) => {
        data.name = item.name
        data.tax_code = item.tax_code
        data.global_name = item.global_name
        data.short_name = item.short_name
        data.address = item.address
        data.province = item.province
        data.province_gso_id = item.province_gso_id
        data.district = item.district
        data.district_gso_id = item.district_gso_id
        data.ward = item.ward
        data.ward_gso_id = item.ward_gso_id
        data.web_site = item.web_site
        data.phone_number = item.phone_number
        data.fax = item.fax
        data.email = item.email
        data.operating_day = item.operating_day
        data.start_date = item.start_date
    }

    const checkCode = async () => {
        if (!data.tax_code) return;
        showLoading();
        const res = await CompanyAPI.getListCompanyDefine({ tax_code: data.tax_code })
        hideLoading();
        if (res.Status && res.Data.data.length > 0) {
            let item = res.Data.data[0];
            data.name = item.name
            data.tax_code = item.tax_code
            data.global_name = item.global_name
            data.short_name = item.short_name
            data.address = item.address
            data.province = item.province
            data.province_gso_id = item.province_gso_id
            data.district = item.district
            data.district_gso_id = item.district_gso_id
            data.ward = item.ward
            data.ward_gso_id = item.ward_gso_id
            data.web_site = item.web_site
            data.phone_number = item.phone_number
            data.fax = item.fax
            data.email = item.email
            data.operating_day = item.operating_day
            data.start_date = item.start_date
        }
    }


    const onComplete = async () => {
        try {
            let isValid = await onValidate();
            if (isValid) {
                showLoading()
                const rs = await onUpdate();
                if (rs.status) {
                    Toast(rs.message || "", "success")
                } else {
                    Toast(rs.message || "", "error")
                }
                hideLoading()
            }

        } catch (error) {
            console.log(error)
        }
    }


    return (
        <div className="w-full h-full flex flex-col">
            <div className="h-[48px] px-3 flex flex-row items-center border-b border-gray-100 ">
                <span className="text-llg font-medium">{t("pos_and_firm")}</span>
            </div>
            <div className="flex-1 p-3 flex flex-row gap-6">
                <div className="flex-[2] flex flex-col space-y-3">
                    
                    <div className="flex flex-col space-y-3">
                        <div className="flex flex-row items-center space-x-2 ">
                            <span className="w-[120px] text-llg font-medium flex-none text-right">{t("company_name")}:</span>
                            <div className="w-full">
                                <div className="flex flex-col w-full">
                                    <SelectCompanyContainer
                                        onChangeKeyword={(value) => {
                                            data.name = value;
                                        }}
                                        name={data.name}
                                        onSelect={onSelectCompany}
                                        placeholder={t("enter_company_name")!}
                                    />
                                    {data.errorName && <span className='font-normal text-lsm text-red-300'>{t(data.errorName)}</span>}
                                </div>
                            </div>

                            {/* <input
                        className="border-b w-full focus:outline-none focus:border-blue-500 relative"
                        placeholder={t("enter_title")!}
                        value={data.name}
                        onChange={(e) => handleChange(e)}
                    />
                    {isOpen && <DropDownListCompanies />} */}
                        </div>
                        <div className="flex flex-row items-center space-x-2">
                            <span className="w-[120px] flex-none text-right">{t("international_name")}:</span>
                            <div className="flex flex-col w-full">
                                <input
                                    placeholder={t("enter_international_name")!}
                                    className="border-b w-full focus:outline-none focus:border-blue-500"
                                    value={data?.global_name}
                                    onChange={(e) => data!.global_name = e.target.value}
                                />
                                {data?.errorGlobalName && <span className='font-normal text-lsm text-red-300'>{t(data?.errorGlobalName || '')}</span>}
                            </div>

                        </div>
                        <div className="flex flex-row items-center space-x-2">
                            <span className="w-[120px] flex-none text-right">{t("short_name")}:</span>
                            <div className="flex flex-col w-full">
                                <input
                                    className="border-b w-full focus:outline-none focus:border-blue-500"
                                    placeholder={t("enter_short_name")!}
                                    value={data?.short_name}
                                    onChange={(e) => data!.short_name = e.target.value}
                                />
                                {data?.errorPhoneNumber && <span className='font-normal text-lsm text-red-300'>{t(data.short_name || '')}</span>}
                            </div>

                        </div>
                        <div className="flex flex-row items-center space-x-2">
                            <span className="w-[120px] flex-none text-right">{t("tax_code")}:</span>
                            <div className="flex flex-col w-full">
                                <input
                                    className="border-b w-full focus:outline-none focus:border-blue-500"
                                    placeholder={t("enter_tax_code")!}
                                    value={data?.tax_code}
                                    onChange={(e) => data!.tax_code = e.target.value}
                                    onBlur={checkCode}
                                />
                                {data?.errorTaxCode && <span className='font-normal text-lsm text-red-300'>{t(data.errorTaxCode)}</span>}
                            </div>
                        </div>

                        <div className="flex flex-row items-center space-x-2">
                            <span className="w-[120px] flex-none text-right">{t("operating_day")}:</span>
                            <DatePickerAnt
                                format="DD/MM/YYYY"
                                placeholder={t("select_operating_day")!}
                                className="px-0"
                                value={data?.operating_day ? moment(data?.operating_day) : undefined}
                                onChange={(value) => {
                                    data!.operating_day = moment(value)
                                }}
                            />
                        </div>
                        <div className="flex flex-row items-center space-x-2">
                            <span className="w-[120px] flex-none text-right">{t("status")}:</span>

                            <RadioGroup
                                data={[
                                    { value: 0, label: t("inactive") },
                                    { value: 1, label: t("active") }
                                ]}
                                value={data?.is_active}
                                onChange={(value) => data!.is_active = value}

                            />

                        </div>



                        <div className="flex flex-row space-x-10">
                            <div className="flex flex-row items-center space-x-2">
                                <span className="w-[120px] flex-none text-right">{t("representative")}:</span>
                                <input
                                    placeholder={t("enter_representative")!}
                                    className="border-b w-full focus:outline-none focus:border-blue-500"
                                    value={data?.representative}
                                    onChange={(e) => data!.representative = e.target.value}
                                />
                            </div>
                            <div className="flex flex-row items-center space-x-2">
                                <span className="w-[120px] flex-none text-right">{t("position")}:</span>
                                <input
                                    placeholder={t("enter_position")!}
                                    className="border-b w-full focus:outline-none focus:border-blue-500"
                                    value={data?.position}
                                    onChange={(e) => data!.position = e.target.value}
                                />
                            </div>
                        </div>
                        <div className="flex flex-row items-center space-x-2">
                            <span className="w-[120px] flex-none text-right">{t("address")}:</span>
                            <div className="flex flex-col w-full">
                                <input
                                    placeholder={t("enter_address")!}
                                    className="border-b w-full focus:outline-none focus:border-blue-500"
                                    value={data?.address}
                                    onChange={(e) => data!.address = e.target.value}
                                />
                                {data?.errorProvince && <span className='font-normal text-lsm text-red-300'>{t(data.errorProvince)}</span>}
                            </div>
                        </div>
                        <div className="flex flex-row items-center space-x-2">
                            <span className="w-[120px] flex-none text-right"></span>
                            <SelectCityDistrictWard
                                placeholder={t("enter_address")!}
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
                                displayValue={data?.province ? `${data?.ward} - ${data?.district} - ${data?.province}` : undefined}
                            />

                        </div>
                        <div className="flex flex-row space-x-10">
                            <div className="flex flex-row items-center space-x-2">
                                <span className="w-[120px] flex-none text-right">{t("phone")}:</span>
                                <div className="flex flex-col w-full">
                                    <input
                                        placeholder={t("enter_phone")!}
                                        className="border-b w-full focus:outline-none focus:border-blue-500"
                                        value={data?.phone_number}
                                        onChange={e => data!.phone_number = e.target.value}
                                    />
                                    {data?.errorPhoneNumber && <span className='font-normal text-lsm text-red-300'>{t(data.errorPhoneNumber)}</span>}
                                </div>
                            </div>
                            <div className="flex flex-row items-center space-x-2">
                                <span className="w-[120px] flex-none text-right">{t("fax")}:</span>
                                <input
                                    placeholder={t("enter_fax")!}
                                    className="border-b w-full focus:outline-none focus:border-blue-500"
                                    value={data?.fax}
                                    onChange={(e) => data!.fax = e.target.value}
                                />
                            </div>
                        </div>
                        <div className="flex flex-row items-center space-x-2">
                            <span className="w-[120px] flex-none text-right">{t("email")}:</span>
                            <div className="flex flex-col w-full">
                                <input
                                    placeholder={t("enter_email")!}
                                    className="border-b w-full focus:outline-none focus:border-blue-500"
                                    value={data?.email}
                                    onChange={(e) => data!.email = e.target.value}
                                />
                                {data?.errorEmail && <span className='font-normal text-lsm text-red-300'>{t(data.errorEmail)}</span>}
                            </div>

                        </div>
                        <div className="flex flex-row items-center space-x-2">
                            <span className="w-[120px] flex-none text-right">{t("website")}:</span>
                            <input
                                placeholder={t("enter_website")!}
                                className="border-b w-full focus:outline-none focus:border-blue-500"
                                value={data?.web_site}
                                onChange={(e) => data!.web_site = e.target.value}
                            />
                        </div>
                    </div>
                </div>
                <div className="flex-1 w-[200px] h-[112px] group2 ">
                    <UploadSingleImage
                        // image={data?.image}
                        onChangeImage={(e) => {
                            readFile(e)
                        }}
                        // src={`/api/v1/resources/view/${data?.image_ids}`}
                        id={data?.image_ids}
                        imageSizeLabel="[16:9]"
                        width={200}
                        height={112}
                        className='w-[200px] h-[112px] text-lxs  object-cover '
                    />
                    
                </div>
            </div>
            <div className="flex flex-row border-t border-gray-100 p-2 justify-end">
                <ButtonBase
                    size="small"
                    template="ActionBlue"
                    label={t("confirm") || ""}
                    onClick={() => onComplete()}
                />
            </div>
        </div>
    )
})