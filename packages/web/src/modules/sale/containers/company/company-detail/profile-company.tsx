import { useCompanyDetailContext } from "core-modules";
import { observer } from "mobx-react";
import moment from "moment";
import { useReducer } from "react";
import { useTranslation } from "react-i18next";
import { hideLoading, showLoading } from "web-common";
import { DatePickerAnt, InputEditing, RadioGroup, Toast } from "web-components";
import { SelectCityDistrictWard } from "web-container";


export const ProfileCompany = observer(() => {
    const [t, i18n, ready] = useTranslation('company', { keyPrefix: 'company_profile' });
    const [_, forceUpdate] = useReducer(x => x + 1, 0)

    const { dataUpdateCompany, setDataUpdateCompany, companyId, onUpdateCompany, onValidate } = useCompanyDetailContext();
    const data = [
        { value: 0, label: t("inactive") },
        { value: 1, label: t("active") }
    ]
    const onCompleteCompany = async () => {
        try {
            let isValid = await onValidate();
            if (isValid) {
                showLoading()
                const rs = await onUpdateCompany(companyId!);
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

    return <div className="flex flex-col py-4">
        <div className="flex flex-col space-y-1">
            <div className="flex flex-row items-center space-x-2 text-llg font-medium">
                <span className="w-[92px] flex-none text-right">{t("company_name")}:</span>
                <div className="flex flex-col w-full">
                    <InputEditing
                        value={dataUpdateCompany?.name}
                        className=" text-md"
                        placeholder={t("enter_company_name")!}
                        onChange={(value) => dataUpdateCompany!.name = value}
                        onBlur={(e) => { onCompleteCompany() }}
                    />
                    {dataUpdateCompany?.errorName && <span className='font-normal text-lsm text-red-300'>{t(dataUpdateCompany.errorName)}</span>}
                </div>

            </div>
            <div className="flex flex-row items-center space-x-2">
                <span className="w-[92px] flex-none text-right">{t("global_name")}:</span>
                <InputEditing
                    value={dataUpdateCompany?.global_name}
                    className=" text-md"
                    placeholder={t("enter_global_name")!}
                    onChange={(value) => dataUpdateCompany!.global_name = value}
                    onBlur={(e) => { onCompleteCompany() }}

                />

            </div>
            <div className="flex flex-row items-center space-x-2">
                <span className="w-[92px] flex-none text-right">{t("short_name")}:</span>

                <InputEditing
                    value={dataUpdateCompany?.short_name}
                    className=" text-md"
                    placeholder={t("enter_short_name")!}
                    onChange={(value) => dataUpdateCompany!.short_name = value}
                    onBlur={(e) => { onCompleteCompany() }}

                />
            </div>
            <div className="flex flex-row items-center space-x-2">
                <span className="w-[92px] flex-none text-right">{t("tax_code")}:</span>
                <InputEditing
                    value={dataUpdateCompany?.tax_code}
                    className=" text-md"
                    placeholder={t("enter_tax_code")!}
                    onChange={(value) => dataUpdateCompany!.tax_code = value}
                    onBlur={(e) => { onCompleteCompany() }}

                />
            </div>

            <div className="flex flex-row items-center space-x-2">
                <span className="w-[92px] flex-none text-right">{t("create_at")}:</span>
                <DatePickerAnt
                    format="DD/MM/YYYY"
                    placeholder={t("select_create_at")!}
                    className="px-0 w-full"
                    value={dataUpdateCompany?.operating_day ? moment(dataUpdateCompany?.operating_day) : undefined}
                    onChange={(value) => {
                        dataUpdateCompany!.operating_day = moment(value)
                        onCompleteCompany()
                    }}
                />

            </div>
            <div className="flex flex-row items-center space-x-2">
                <span className="w-[92px] flex-none text-right">{t("status")}:</span>


                <RadioGroup
                    data={[
                        { value: 0, label: t("inactive") },
                        { value: 1, label: t("active") }
                    ]}
                    value={dataUpdateCompany?.is_active}
                    onChange={(value) => dataUpdateCompany!.is_active = value}
                    onClick={() =>  onCompleteCompany() }
                />

            </div>



            <div className="flex flex-row space-x-10">
                <div className="flex flex-row items-center space-x-2">
                    <span className="w-[92px] flex-none text-right">{t("representative")}:</span>
                    <InputEditing
                        value={dataUpdateCompany?.representative}
                        className=" text-md"
                        placeholder={t("enter_representative")!}
                        onChange={(value) => dataUpdateCompany!.representative = value}
                        onBlur={(e) => { onCompleteCompany() }}

                    />
                </div>
                <div className="flex flex-row items-center space-x-2">
                    <span className="w-[92px] flex-none text-right">{t("position")}:</span>
                    <InputEditing
                        value={dataUpdateCompany?.position}
                        className=" text-md"
                        placeholder={t("enter_position")!}
                        onChange={(value) => dataUpdateCompany!.position = value}
                        onBlur={(e) => { onCompleteCompany() }}

                    />
                </div>
            </div>
            <div className="flex flex-row items-center space-x-2">
                <span className="w-[92px] flex-none text-right">{t("address")}:</span>
                <InputEditing
                    value={dataUpdateCompany?.address}
                    className=" text-md"
                    placeholder={t("enter_address")!}
                    onChange={(value) => dataUpdateCompany!.address = value}
                    onBlur={(e) => { onCompleteCompany() }}

                />
            </div>
            <div className="flex flex-row items-center space-x-2">
                <span className="w-[92px] flex-none text-right"></span>
                <SelectCityDistrictWard
                    placeholder={t("enter_address")!}
                    onSelect={(province, district, ward) => {
                        dataUpdateCompany!.district = district.name
                        dataUpdateCompany!.province = province.name
                        dataUpdateCompany!.ward = ward.name
                        dataUpdateCompany!.district_gso_id = district.gso_id
                        dataUpdateCompany!.province_gso_id = province.gso_id
                        dataUpdateCompany!.ward_gso_id = ward.gso_id
                        forceUpdate();
                    }}
                    provinceProps={dataUpdateCompany?.province}
                    districtProps={dataUpdateCompany?.district}
                    wardProps={dataUpdateCompany?.ward}
                    displayValue={dataUpdateCompany?.province ? `${dataUpdateCompany?.ward} - ${dataUpdateCompany?.district} - ${dataUpdateCompany?.province}` : undefined}
                />

            </div>
            <div className="flex flex-row space-x-10">
                <div className="flex flex-row items-center space-x-2">
                    <span className="w-[92px] flex-none text-right">{t("phone")}:</span>
                    <div className="flex flex-col">
                        <InputEditing
                            value={dataUpdateCompany?.phone_number}
                            className=" text-md"
                            placeholder={t("enter_phone")!}
                            onChange={(value) => dataUpdateCompany!.phone_number = value}
                            onBlur={(e) => { onCompleteCompany() }}

                        />
                        {dataUpdateCompany?.errorPhoneNumber && <span className='font-normal text-lsm text-red-300'>{t(dataUpdateCompany.errorPhoneNumber)}</span>}
                    </div>
                </div>
                <div className="flex flex-row items-center space-x-2">
                    <span className="w-[92px] flex-none text-right">{t("fax")}:</span>
                    <InputEditing
                        value={dataUpdateCompany?.fax}
                        className=" text-md"
                        placeholder={t("enter_fax")!}
                        onChange={(value) => dataUpdateCompany!.fax = value}
                        onBlur={(e) => { onCompleteCompany() }}

                    />
                </div>
            </div>
            <div className="flex flex-row items-center space-x-2">
                <span className="w-[92px] flex-none text-right">{t("email")}:</span>
                <InputEditing
                    value={dataUpdateCompany?.email}
                    className=" text-md"
                    placeholder={t("enter_email")!}
                    onChange={(value) => dataUpdateCompany!.email = value}
                    onBlur={(e) => { onCompleteCompany() }}

                />
            </div>
            <div className="flex flex-row items-center space-x-2">
                <span className="w-[91px] flex-none text-right">{t("website")}:</span>
                <InputEditing
                    value={dataUpdateCompany?.url}
                    className=" text-md"
                    placeholder={t("enter_website")!}
                    onChange={(value) => dataUpdateCompany!.url = value}
                    onBlur={(e) => { onCompleteCompany() }}
                />
            </div>
        </div>
    </div>
})