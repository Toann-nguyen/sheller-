import { ContactJobModel, ContactRelationModel, CustomerJobModel, CustomerModel } from "core-model";
import { CustomerAPI, SystemAPI } from "core-server";
import { observer } from "mobx-react";
import moment from "moment";
import { useEffect, useState } from "react";
import { useTranslation } from "react-i18next";
import { SelectCompanyContainer } from "src/based/containers/select-company";
import { hideLoading, showLoading } from "web-common";
import { ButtonBase, CheckBox, DatePickerAnt, RadioGroup, Toast } from "web-components";
import { SelectCityDistrictWard } from "web-container";

interface ICreateProps {
    customer?: CustomerModel;
    onRefresh: () => void;
    close: () => void;
    isShowClose?: boolean;
    itemUpdate?: CustomerJobModel;
    dataLength?: number;
}

export const AddCompanyCustomer = observer(({ dataLength, customer, onRefresh, close, isShowClose, itemUpdate }: ICreateProps) => {
    const [t, i18n, ready] = useTranslation('contact', { keyPrefix: 'detail_contact' })
    const [dataCreate, setDataCreate] = useState<ContactJobModel>(new ContactJobModel());
    const [isValidate, setIsValidate] = useState(true);
    useEffect(() => {
        if (itemUpdate) {
            let data = new ContactJobModel();
            let newItemUpdate = JSON.parse(JSON.stringify(itemUpdate))
            Object.assign(data, newItemUpdate);
            setDataCreate(data);
        }
    }, [itemUpdate])

    const onSave = async () => {
        let isValidate = true;

        if (isValidate && !dataCreate.company_name) {
            isValidate = false;
        }
        if (isValidate && dataCreate.type === 2 && !dataCreate.tax_code) {
            isValidate = false;
        }
        if (isValidate && !dataCreate.position) {
            isValidate = false;
        }
        setIsValidate(isValidate);
        if (!isValidate) {
            return;
        }
        if (dataLength === 0) {
            dataCreate.is_default = 1;
        }

        showLoading()
        let res = await CustomerAPI.createJob(customer?.id!, { ...dataCreate });
        hideLoading()
        if (res.Status) {
            setDataCreate(new ContactRelationModel());
            onRefresh();
            close();
            Toast(res.Message, "success");
        } else {
            Toast(res.Message, "error");
        }
    }

    const onUpdate = async () => {
        let isValidate = true;

        if (isValidate && !dataCreate.company_name) {
            isValidate = false;
        }
        if (isValidate && dataCreate.type === 2 && !dataCreate.tax_code) {
            isValidate = false;
        }
        if (isValidate && !dataCreate.position) {
            isValidate = false;
        }
        setIsValidate(isValidate);
        if (!isValidate) {
            return;
        }
        showLoading()
        let res = await CustomerAPI.updateJob(customer?.id!, itemUpdate?.id, dataCreate);
        hideLoading()
        if (res.Status) {
            itemUpdate!.type = dataCreate.type;
            itemUpdate!.phone_number = dataCreate.phone_number;
            itemUpdate!.email = dataCreate.email;
            itemUpdate!.company_name = dataCreate.company_name;
            itemUpdate!.company_id = dataCreate.company_id;
            itemUpdate!.tax_code = dataCreate.tax_code;
            itemUpdate!.address = dataCreate.address;
            itemUpdate!.province = dataCreate.province;
            itemUpdate!.province_gso_id = dataCreate.province_gso_id;
            itemUpdate!.district = dataCreate.district;
            itemUpdate!.district_gso_id = dataCreate.district_gso_id;
            itemUpdate!.ward = dataCreate.ward;
            itemUpdate!.ward_gso_id = dataCreate.ward_gso_id;
            itemUpdate!.position = dataCreate.position;
            itemUpdate!.is_working = dataCreate.is_working;
            itemUpdate!.start_work = dataCreate.start_work;
            itemUpdate!.end_work = dataCreate.end_work;
            setDataCreate(new ContactRelationModel());
            close();
            Toast(res.Message, "success");
        } else {
            Toast(res.Message, "error");
        }
    }

    const onSelectCompany = (item) => {
        dataCreate.company_id = item.id;
        dataCreate.company_name = item.name;
        dataCreate.tax_code = item.tax_code;
        dataCreate.email = item.email;
        dataCreate.phone_number = item.phone_number;
        dataCreate.address = item.address;
        dataCreate.province = item.province;
        dataCreate.province_gso_id = item.province_gso_id;
        dataCreate.district = item.district;
        dataCreate.district_gso_id = item.district_gso_id;
        dataCreate.ward = item.ward;
        dataCreate.ward_gso_id = item.ward_gso_id;
        dataCreate.address = item.address;
    }

    const checkCode = () => {
        showLoading();
        SystemAPI.listCompany({ tax_code: dataCreate.tax_code }).then((res) => {
            if (res.Status) {
                if (res.Data.data.length > 0) {
                    let item = res.Data.data[0];
                    dataCreate.company_id = item.id;
                    dataCreate.company_name = item.name;
                    dataCreate.tax_code = item.tax_code;
                    dataCreate.email = item.email;
                    dataCreate.phone_number = item.phone_number;
                    dataCreate.address = item.address;
                    dataCreate.province = item.province;
                    dataCreate.province_gso_id = item.province_gso_id;
                    dataCreate.district = item.district;
                    dataCreate.district_gso_id = item.district_gso_id;
                    dataCreate.ward = item.ward;
                    dataCreate.ward_gso_id = item.ward_gso_id;
                    dataCreate.address = item.address;
                } else {
                    dataCreate.company_id = undefined;
                    // dataCreate.company_name = undefined;
                }
            }
        }).finally(() => {
            hideLoading();
        })
    }

    return <div className="flex flex-col space-y-2 p-3 bg-gray-50">
        <div className="flex flex-row space-x-2 w-full">
            <span className="w-[150px] flex-none text-right text-gray-900">{t("business_type")}:</span>
            <RadioGroup
                data={[
                    { value: 2, label: t("company") },
                    { value: 1, label: t("personal") },
                ]}
                value={dataCreate.type}
                onChange={(value) => { dataCreate.type = value }}
            />
        </div>
        <div className="flex flex-row space-x-2 w-full">
            <span className="w-[150px] flex-none text-right text-gray-900">{t("company_name")}:</span>
            <SelectCompanyContainer
                onChangeKeyword={(value) => {
                    dataCreate.company_name = value;
                }}
                name={dataCreate.company_name}
                onSelect={onSelectCompany}
                placeholder={t("enter_company_name")!}
            />
        </div>
        {!isValidate && !dataCreate.company_name &&
            <div className="flex flex-row w-full space-x-2">
                <span className="w-[150px]" />
                <span className="text-red-400">{t("please_enter_company_name")}</span>
            </div>
        }
        <div className="flex flex-row space-x-2 w-full items-center">
            {dataCreate.type === 2 &&
                <div className="flex flex-row space-x-2 items-center w-full">
                    <span className="w-[150px] flex-none text-right text-gray-900">{t("business_code")}:</span>
                    <input
                        value={dataCreate.tax_code}
                        onChange={(e) => dataCreate.tax_code = e.target.value}
                        onBlur={checkCode}
                        placeholder={t("enter_business_code")!}
                        className="px-0 mx-0 bg-transparent text-gray-700 w-full focus:outline-none border-b border-gray-200"
                    />
                </div>
            }
            {!isValidate && dataCreate.type === 2 && !dataCreate.tax_code &&
                <div className="flex flex-row w-full space-x-2">
                    <span className="w-[150px]" />
                    <span className="text-red-400">{t("please_enter_business_code")}</span>
                </div>
            }
        </div>
        <div className="flex flex-row space-x-2 w-full">
            <div className="flex flex-row space-x-2 items-center w-full">
                <span className="w-[150px] flex-none text-right text-gray-900">Email:</span>
                <input
                    value={dataCreate.email}
                    onChange={(e) => dataCreate.email = e.target.value}
                    placeholder={t("enter_email")!}
                    className="px-0 mx-0 bg-transparent text-gray-700 w-full focus:outline-none border-b border-gray-200"
                />
            </div>
            <div className="flex flex-row space-x-2 items-center w-full">
                <span className="w-[150px] flex-none text-right text-gray-900">{t("mobile")}:</span>
                <input
                    value={dataCreate.phone_number}
                    onChange={(e) => dataCreate.phone_number = e.target.value}
                    placeholder={t("enter_phone")!}
                    className="px-0 mx-0 bg-transparent text-gray-700 w-full focus:outline-none border-b border-gray-200"
                />
            </div>
        </div>
        <div className="flex flex-row space-x-2 w-full">
            <span className="w-[150px] flex-none text-right text-gray-900">{t("address")}:</span>
            <div className="flex flex-col space-y-2">
                <input
                    value={dataCreate.address}
                    onChange={(e) => dataCreate.address = e.target.value}
                    placeholder={t("enter_address")!}
                    className="px-0 mx-0 text-gray-700 bg-transparent w-full focus:outline-none border-b border-gray-200"
                />
                <div className="w-full">
                    <SelectCityDistrictWard
                        placeholder={t("select_province")!}
                        onSelect={(province, district, ward) => {
                            console.log(province, district, ward)
                            dataCreate.district_gso_id = district.gso_id;
                            dataCreate.district = district.name;
                            dataCreate.province = province.name;
                            dataCreate.province_gso_id = province.gso_id
                            dataCreate.ward = ward.name;
                            dataCreate.ward_gso_id = ward.gso_id
                        }}
                        displayValue={dataCreate.province ? `${dataCreate.ward} - ${dataCreate.district} - ${dataCreate.province}` : undefined}
                    />
                </div>
            </div>
        </div>

        <div className="flex flex-row space-x-2 w-full">
            <span className="w-[150px] flex-none text-right text-gray-900">{t("position")}:</span>
            <input
                value={dataCreate.position}
                onChange={(e) => dataCreate.position = e.target.value}
                placeholder={t("enter_position")!}
                className="px-0 mx-0 bg-transparent text-gray-700 w-full focus:outline-none border-b border-gray-200"
            />
        </div>
        {!isValidate && !dataCreate.position &&
            <div className="flex flex-row w-full space-x-2">
                <span className="w-[150px]" />
                <span className="text-red-400">{t("please_enter_position")}</span>
            </div>
        }
        <div className="flex flex-row items-center">
            <span className="w-[150px] flex-none text-right text-gray-900"></span>
            <CheckBox label={t("is_work")!} size="xs"
                checked={dataCreate.is_working === 1}
                onChange={() => dataCreate.is_working = dataCreate.is_working === 1 ? 0 : 1}
            />
        </div>
        <div className="flex flex-row space-x-2 w-full">
            <div className="flex flex-row items-center">
                <span className="w-[150px] flex-none text-right text-gray-900">{t("start")}:</span>
                <div>
                    <DatePickerAnt
                        placeholder="DD/MM/YYYY"
                        format={"DD/MM/YYYY"}
                        clearIcon={false}
                        inputClassName="bg-transparent"
                        value={dataCreate.start_work ? moment(dataCreate.start_work) : undefined}
                        onChange={(value) => { dataCreate.start_work = moment(value).format("YYYY/MM/DD") }}
                    />
                </div>
            </div>
            <div className="flex flex-row items-center">
                <span className="w-[150px] flex-none text-right text-gray-900">{t("end")}:</span>
                <div>
                    <DatePickerAnt
                        placeholder="DD/MM/YYYY"
                        format={"DD/MM/YYYY"}
                        clearIcon={false}
                        inputClassName="bg-transparent"
                        value={dataCreate.end_work ? moment(dataCreate.end_work) : undefined}
                        onChange={(value) => { dataCreate.end_work = moment(value).format("YYYY/MM/DD") }}
                    />
                </div>
            </div>

        </div>
        <div className="flex flex-row space-x-2 w-full">
            <span className="w-[150px] flex-none text-right text-gray-900">{t("business_description")}:</span>
            <input
                value={dataCreate.business_description}
                onChange={(e) => dataCreate.business_description = e.target.value}
                placeholder={t("enter_business_description")!}
                className="px-0 mx-0 bg-transparent text-gray-700 w-full focus:outline-none border-b border-gray-200"
            />
        </div>
        <div className="border-t py-2 flex flex-row items-center justify-end space-x-2">
            <ButtonBase label={t("cancel")!} size="xs" onClick={close} template="ActionBgNone" />
            <ButtonBase label={t("save")!} size="xs" template="ActionBlueOutline" onClick={itemUpdate ? onUpdate : onSave} />
        </div>
    </div>
})