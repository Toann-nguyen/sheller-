import { TaxAddressModel } from "core-model";
import { useDetailOrderContext } from "core-modules";
import { observer } from "mobx-react";
import { useEffect, useState } from "react";
import { useTranslation } from "react-i18next";
import { hideLoading, showLoading } from "web-common";
import { ButtonBase, CheckBox, IconBase, InputEditing, Toast } from "web-components";
import { SelectAdress } from "web-container";
interface IProps {
    close: () => void;
    onList: () => void;
    updateItem?: TaxAddressModel;
}

export const CreateTaxAddress = observer(({ updateItem, close, onList }: IProps) => {
    const [t] = useTranslation('tax-address')
    const { createTaxAddress, updateTaxAddress } = useDetailOrderContext();
    const [isValidate, setValidate] = useState(false);
    const [create, setCreate] = useState<TaxAddressModel>(new TaxAddressModel())

    useEffect(() => {
        if (updateItem)
            setCreate(updateItem)
    }, [updateItem])

    const Validate = () => {
        setValidate(true)
        if (!create.tax_code || create.tax_code.length === 0) {
            return false;
        }
        if (!create.business_name || create.business_name.length === 0) {
            return false;
        }
        if (!create.address || create.address.length === 0) {
            return false;
        }
        if (!create.email || create.email.length === 0) {
            return false;
        }

        if (!create.buyer_name || create.buyer_name.length === 0) {
            return false;
        }
        if (!create.phone_number || create.phone_number.length === 0) {
            return false;
        }
        return true;
    }

    const onSubmit = async () => {
        try {
            if (!Validate()) {
                return;
            }
            showLoading();
            let res = await createTaxAddress(create);
            hideLoading();
            if (res.Status) {
                Toast(t("create_success"), "success");
                onList()
            } else {
                Toast(res.Message, "error");
            }
        } catch (e) {
            hideLoading();
        }
    }

    const onUpdate = async () => {
        try {
            if (!Validate())
                return;
            showLoading();
            let res = await updateTaxAddress(create);
            hideLoading();
            if (res.Status) {
                Toast(t("update_success"), "success");
                onList()
            } else {
                Toast(res.Message, "error");
            }
        } catch (e) {
            hideLoading();
        }
    }

    return <div>
        <div className="flex flex-row justify-between border-b p-4">
            <span className="text-lg font-medium">{t("create_new")}</span>
            <button onClick={close}>
                <IconBase icon="close-outline" size={"16px"} />
            </button>
        </div>
        <div className="min-h-[300px]">
            <div className="flex flex-col max-h-[500px] overflow-y-auto space-y-2 p-4">
                <div className="flex flex-row space-x-4">
                    <span className="w-[150px] text-right flex-none">{t("code")}</span>
                    <div className="w-full flex-1">
                        <InputEditing
                            onChange={(value) => create.tax_code = value}
                            value={create.tax_code}
                        />
                        {isValidate && (!create?.tax_code || create.tax_code.length === 0) &&
                            <span className="text-red-400 text-xs">{t("error_code")}</span>
                        }
                    </div>
                </div>
                <div className="flex flex-row space-x-4">
                    <span className="w-[150px] text-right flex-none">{t("company")}</span>
                    <div className="w-full flex-1">
                        <InputEditing
                            onChange={(value) => create.business_name = value}
                            value={create.business_name}
                        />
                        {isValidate && (!create?.business_name || create.business_name.length === 0) &&
                            <span className="text-red-400 text-xs">{t("error_business")}</span>
                        }
                    </div>
                </div>
                <div className="flex flex-row space-x-4">
                    <span className="w-[150px] text-right flex-none">{t("province")}</span>
                    <div className="w-full flex-1">
                        <SelectAdress
                            type='city'
                            callbackAdress={(res) => {
                                console.log("res", res)
                                if (create.province_gso_id !== res.gso_id) {
                                    create.district_gso_id = undefined;
                                    create.district = undefined;
                                    create.ward = undefined;
                                    create.ward_gso_id = undefined;
                                }
                                create.province_gso_id = res.gso_id;
                                create.province = res.name;
                            }}
                            value={create.province_gso_id}
                        />
                        {isValidate && (!create?.province_gso_id) &&
                            <span className="text-red-400 text-xs">{t("error_province")}</span>
                        }
                    </div>
                </div>
                <div className="flex flex-row space-x-4">
                    <span className="w-[150px] text-right flex-none">{t("district")}</span>
                    <div className="w-full flex-1">
                        <SelectAdress
                            type='district'
                            disable={!create.province}
                            provinceId={create.province_gso_id}
                            callbackAdress={(res) => {
                                create.district_gso_id = res.gso_id;
                                create.district = res.name;
                                create.ward_gso_id = undefined;
                                create.ward = undefined;
                            }}
                            value={create.district_gso_id}
                        />
                        {isValidate && (!create?.district_gso_id) &&
                            <span className="text-red-400 text-xs">{t("error_district")}</span>
                        }
                    </div>
                </div>
                <div className="flex flex-row space-x-4">
                    <span className="w-[150px] text-right flex-none">{t("ward")}</span>
                    <div className="w-full flex-1">
                        <SelectAdress
                            type='wards'
                            disable={!create.district}
                            districtId={create.district_gso_id}
                            callbackAdress={(res) => {
                                create.ward_gso_id = res.gso_id;
                                create.ward = res.name;
                            }}
                            value={create.ward_gso_id}
                        />
                        {isValidate && (!create?.ward_gso_id) &&
                            <span className="text-red-400 text-xs">{t("error_district")}</span>
                        }
                    </div>
                </div>
                <div className="flex flex-row space-x-4">
                    <span className="w-[150px] text-right flex-none">{t("address_company")}</span>
                    <div className="w-full flex-1">
                        <InputEditing
                            onChange={(value) => create.address = value}
                            value={create.address}
                        />
                        {isValidate && (!create?.address || create.address.length === 0) &&
                            <span className="text-red-400 text-xs">{t("error_address")}</span>
                        }
                    </div>
                </div>
                <div className="flex flex-row space-x-4">
                    <span className="w-[150px] text-right flex-none">{t("email")}</span>
                    <div className="w-full flex-1">
                        <InputEditing
                            onChange={(value) => create.email = value}
                            value={create.email}
                        />
                        {isValidate && (!create?.email || create.email.length === 0) &&
                            <span className="text-red-400 text-xs">{t("error_email")}</span>
                        }
                    </div>
                </div>
                <div className="flex flex-row space-x-4">
                    <span className="w-[150px] text-right flex-none">{t("buyer_name")}</span>
                    <div className="w-full flex-1">
                        <InputEditing
                            onChange={(value) => create.buyer_name = value}
                            value={create.buyer_name}
                        />
                        {isValidate && (!create?.buyer_name || create.buyer_name.length === 0) &&
                            <span className="text-red-400 text-xs">{t("error_buyer_name")}</span>
                        }
                    </div>
                </div>
                <div className="flex flex-row space-x-4">
                    <span className="w-[150px] text-right flex-none">{t("buyer_phonenumber")}</span>
                    <div className="w-full flex-1">
                        <InputEditing
                            onChange={(value) => create.phone_number = value}
                            value={create.phone_number}
                        />
                        {isValidate && (!create?.phone_number || create.phone_number.length === 0) &&
                            <span className="text-red-400 text-xs">{t("error_buyer_phone")}</span>
                        }
                    </div>
                </div>
                <div className="flex flex-row space-x-4">
                    <span className="w-[140px] text-right flex-none"></span>
                    <CheckBox label={t("default")!}
                        size="xs"
                        checked={create.is_default}
                        onChange={(value) => create.is_default = value}
                    />
                </div>
            </div>
        </div>
        <div className="flex flex-row items-center justify-between py-2 px-4 border-t">
            <div />
            <div className="flex flex-row space-x-3">
                <ButtonBase label={t("back")!} size="xs" onClick={onList} />
                <ButtonBase label={t("submit")!} size="xs" template="ActionBlueOutline" iconLeft="done-outline"
                    onClick={updateItem ? onUpdate : onSubmit}
                />
            </div>
        </div>
    </div>
})

