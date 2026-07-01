import { normalizePhoneNumber } from "core-common";
import { useCreateCompanyContext } from "core-modules";
import { CompanyAPI } from "core-server";
import { observer } from "mobx-react";
import { useReducer } from "react";
import { useTranslation } from "react-i18next";
import { hideLoading, showLoading } from "web-common";
import { SelectCityDistrictWard } from "web-container";
import { CreateCompanyImages } from "./create-company-images";
import { SelectCompanyContainer } from "./select-company-container";
interface IProps {
}

export const ContentCreateCompany = observer(({ }: IProps) => {
    const [t, i18n, ready] = useTranslation('company', { keyPrefix: 'create' });
    const [_, forceUpdate] = useReducer(x => x + 1, 0)

    const { data, onClear } = useCreateCompanyContext();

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
        data.url = item.url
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
            data.url = item.url
            data.phone_number = item.phone_number
            data.fax = item.fax
            data.email = item.email
            data.operating_day = item.operating_day
            data.start_date = item.start_date
        }
    }

    return <div className="flex flex-row p-3 gap-3 pb-8">
        <div className="flex items-center justify-center bg-[#F5F5F5] py-[21px] w-[200px] h-[112px] ">
            {/* <img src="/images/ows.png" alt="" /> */}
            <CreateCompanyImages />
        </div>
        <div className="flex flex-col w-4/5">
            <div className="flex flex-col space-y-3">
                <div className="flex flex-row items-center space-x-2 ">
                    <span className="w-[150px] flex-none text-right">{t("title")}:</span>
                    <div className="w-full">
                        <div className="flex flex-col w-full">
                            <SelectCompanyContainer
                                onChangeKeyword={(value) => {
                                    data.name = value;
                                }}
                                name={data.name}
                                onSelect={onSelectCompany}
                                placeholder={t("enter_title")!}
                            />
                            {data.errorName && <span className='font-normal text-lsm text-red-300'>{t(data.errorName)}</span>}
                        </div>
                    </div>

                </div>
                <div className="flex flex-row items-center space-x-2">
                    <span className="w-[150px] flex-none text-right">{t("tax_code")}:</span>
                    <div className="flex flex-col w-full">
                        <input
                            className="border-b w-full focus:outline-none focus:border-blue-500"
                            placeholder={t("enter_tax_code")!}
                            value={data.tax_code || ""}
                            onChange={(e) => data.tax_code = e.target.value}
                            onBlur={checkCode}
                        />
                        {data.errorTaxCode && <span className='font-normal text-lsm text-red-300'>{t(data.errorTaxCode)}</span>}
                    </div>

                </div>
                <div className="flex flex-row items-center space-x-2">
                    <span className="w-[150px] flex-none text-right">{t("name_global")}:</span>
                    <input
                        placeholder={t("enter_name_global")!}
                        className="border-b w-full focus:outline-none focus:border-blue-500"
                        value={data.global_name || ""}
                        onChange={(e) => data.global_name = e.target.value}
                    />
                </div>
                <div className="flex flex-row items-center space-x-2">
                    <span className="w-[150px] flex-none text-right">{t("short_name")}:</span>
                    <input
                        className="border-b w-full focus:outline-none focus:border-blue-500"
                        placeholder={t("enter_short_name")!}
                        value={data.short_name || ""}
                        onChange={(e) => data.short_name = e.target.value}
                    />
                </div>

                <div className="flex flex-row items-center space-x-2">
                    <span className="w-[150px] flex-none text-right">{t("detail_address")}:</span>
                    <input
                        placeholder={t("enter_detail_address")!}
                        className="border-b w-full focus:outline-none focus:border-blue-500"
                        value={data.address || ""}
                        onChange={(e) => data.address = e.target.value}
                    />
                </div>
                <div className="flex flex-row items-center space-x-2">
                    <span className="w-[150px] flex-none text-right"></span>
                    <div className="flex flex-col w-full">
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
                            wardProps={data.ward}
                            displayValue={data?.province ? `${data?.ward} - ${data?.district} - ${data?.province}` : undefined}
                        />
                        {data.errorProvince && <span className='font-normal text-lsm text-red-300'>{t(data.errorProvince)}</span>}
                    </div>

                </div>

                <div className="flex flex-row items-center space-x-2">
                    <span className="w-[150px] flex-none text-right">{t("website")}:</span>
                    <input
                        placeholder={t("enter_website")!}
                        className="border-b w-full focus:outline-none focus:border-blue-500"
                        value={data.url || ""}
                        onChange={(e) => data.url = e.target.value}
                    />
                </div>

                <div className="flex flex-row space-x-10">
                    <div className="flex flex-row items-center space-x-2">
                        <span className="w-[150px] flex-none text-right">{t("phone")}:</span>
                        <div className="flex flex-col w-full">
                            <input
                                placeholder={t("enter_phone")!}
                                className="border-b w-full focus:outline-none focus:border-blue-500"
                                value={normalizePhoneNumber(data?.phone_number) || ""}
                                onChange={(e) => data.phone_number = e.target.value}
                            />
                            {data.errorPhoneNumber && <span className='font-normal text-lsm text-red-300'>{t(data.errorPhoneNumber)}</span>}
                        </div>
                    </div>
                    <div className="flex flex-row items-center space-x-2">
                        <span className="w-[150px] flex-none text-right">{t("fax")}:</span>
                        <input
                            placeholder={t("enter_fax")!}
                            className="border-b w-full focus:outline-none focus:border-blue-500"
                            value={data.fax || ""}
                            onChange={(e) => data.fax = e.target.value}
                        />
                    </div>
                </div>
                <div className="flex flex-row items-center space-x-2">
                    <span className="w-[150px] flex-none text-right">{t("email")}:</span>
                    <div className="flex flex-col w-full">
                        <input
                            placeholder={t("enter_email")!}
                            className="border-b w-full focus:outline-none focus:border-blue-500"
                            value={data.email || ""}
                            onChange={(e) => data.email = e.target.value}
                        />
                        {data.errorEmail && <span className='font-normal text-lsm text-red-300'>{t(data.errorEmail)}</span>}
                    </div>
                </div>
            </div>
        </div>
    </div>
})