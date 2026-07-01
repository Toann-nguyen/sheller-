import { Modal } from "antd";
import { ContactJobModel, ContactRelationModel, PRODUCT_QUOTE_OBJECT_TYPE, ResponseUseCase } from "core-model";
import { ContactAPI, CustomerAPI, ProductQuoteRecipentModel, SystemAPI } from "core-server";
import { observer } from "mobx-react";
import moment from "moment";
import { forwardRef, useImperativeHandle, useState } from "react";
import { useTranslation } from "react-i18next";
import { SelectCompanyContainer } from "src/based/containers/select-company";
import { hideLoading, showLoading } from "web-common";
import { ButtonBase, ButtonIcon, CheckBox, DatePickerAnt, RadioGroup, Toast } from "web-components";
import { SelectCityDistrictWard } from "web-container";
import './modal-add-company.css';
interface ICreateProps {
    contact?: ProductQuoteRecipentModel
    type?: PRODUCT_QUOTE_OBJECT_TYPE
    triggerFetchJobDetail?: (value: ContactJobModel) => void
}

export const ModalAddCompany = observer(forwardRef(({ contact, type, triggerFetchJobDetail }: ICreateProps, ref) => {
    const [t, i18n, ready] = useTranslation('contact', { keyPrefix: 'detail_contact' })
    const [dataCreate, setDataCreate] = useState<ContactJobModel>(new ContactJobModel());
    const [isValidate, setIsValidate] = useState(true);
    const [openModal, setOpenModal] = useState(false);

    const onCloseModal = () => {
        setOpenModal(false);
    }

    const onOpenModal = () => {
        setOpenModal(true);
    }

    useImperativeHandle<any, any>(ref, () => ({
        close: () => onCloseModal(),
        open: () => onOpenModal(),
    }), [])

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
        dataCreate.is_default = 1;
        let res: ResponseUseCase<any> = {
            status: false,
            data: undefined,
            message: "",
        }
        showLoading()
        if (type === PRODUCT_QUOTE_OBJECT_TYPE.CUSTOMER) {
            let resApi = await CustomerAPI.createJob(contact?.id!, { ...dataCreate });
            res.status = resApi.Status;
            res.message = resApi.Message;
        }
        if (type === PRODUCT_QUOTE_OBJECT_TYPE.LEAD) {
            let resApi = await ContactAPI.createJob(contact?.id!, { ...dataCreate });
            res.status = resApi.Status;
            res.message = resApi.Message;
        }
        hideLoading()
        if (res.status) {
            contact?.jobs?.push(dataCreate);
            triggerFetchJobDetail && triggerFetchJobDetail(dataCreate);
            setDataCreate(new ContactRelationModel());
            onCloseModal();
            Toast(res.message || "", "success");
        } else {
            Toast(res.message || "", "error");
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

    return (
        <Modal
            footer={null}
            width={900}
            className="ant-modal-add-company"
            closable={false}
            open={openModal}
        >
            <div className="flex flex-col ">
                <div className="flex flex-row justify-between p-4 items-center border-b border-gray-100">
                    <span className="text-llg font-medium">{t("add_company")}</span>
                    <ButtonIcon
                        icon="close-outline"
                        onClick={onCloseModal}
                        size="xs"
                    />
                </div>
                <div className="flex flex-col space-y-2 p-3 ">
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

                </div>
                <div className="border-t py-2.5 px-4 flex flex-row items-center justify-end space-x-2">
                    <ButtonBase label={t("cancel")!} size="small" onClick={onCloseModal} template="ActionBgNone" />
                    <ButtonBase iconLeft="add-outline" label={t("save")!} size="small" template="ActionBlue" onClick={onSave} />
                </div>
            </div>
        </Modal>
    )

}))