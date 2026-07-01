import { AddressModel, TypeAddress } from "core-model";
import { useCretateOrderProductContext } from "core-modules";
import { observer } from "mobx-react";
import { useEffect, useState } from "react";
import { useTranslation } from "react-i18next";
import { hideLoading, showLoading } from "web-common";
import { ButtonBase, CheckBox, InputEditing, RadioGroup, Toast } from "web-components";
import { SelectCityDistrictWard } from "web-container";
interface IProps {
    close: (value: boolean) => void;
    updateItem?: AddressModel;
}

export const CreateAddress = observer(({ updateItem, close }: IProps) => {
    const [t] = useTranslation('address')
    const { createAddress, updateAddress } = useCretateOrderProductContext();
    const [isValidate, setValidate] = useState(false);
    const [create, setCreate] = useState<AddressModel>(new AddressModel())

    useEffect(() => {
        if (updateItem)
            setCreate(updateItem)
    }, [updateItem])

    const Validate = () => {
        setValidate(true)
        if (!create.name || create.name.length === 0) {
            return false;
        }
        if (!create.phone_number || create.phone_number.length === 0) {
            return false;
        }
        if (!create.address || create.address.length === 0) {
            return false;
        }
        if (!create.province_gso_id || create.province_gso_id.length === 0) {
            return false;
        }

        if (!create.district_gso_id || create.district_gso_id.length === 0) {
            return false;
        }
        if (!create.ward_gso_id || create.ward_gso_id.length === 0) {
            return false;
        }
        if (!create.address || create.address.length === 0) {
            return false;
        }
        if (!create.ward_gso_id || create.ward_gso_id.length === 0) {
            return false;
        }
        return true;
    }


    const onSubmit = async () => {
        try {
            if (!Validate())
                return;
            showLoading();
            let res = await createAddress(create);
            hideLoading();
            if (res.Status) {
                close(false)
                Toast(t("create_success"), "success");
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
            let res = await updateAddress(create);
            hideLoading();
            if (res.Status) {
                Toast(t("update_success"), "success");
            } else {
                Toast(res.Message, "error");
            }
        } catch (e) {
            hideLoading();
        }
    }

    return <div className="bg-gray-50">
        <div className="">
            <div className="flex flex-col overflow-y-auto space-y-2 p-4">
                <div className="flex flex-row space-x-4 items-center">
                    <span className="text-left flex-none">{t("name")}:</span>
                    <div className="w-full">
                        <InputEditing
                            placeholder={t("enter_recipient_name") || ""}
                            onChange={(value) => create.name = value}
                            value={create.name}
                        />
                        {isValidate && (!create?.name || create.name.length === 0) &&
                            <span className="text-red-400 text-xs">{t("error_fullname")}</span>
                        }
                    </div>
                </div>
                <div className="flex flex-row space-x-4 items-center">
                    <span className="text-right flex-none">{t("phone_number")}:</span>
                    <div className="w-full">
                        <InputEditing
                            placeholder={t("enter_phone_number") || ""}
                            onChange={(value) => create.phone_number = value}
                            value={create.phone_number}
                        />
                        {isValidate && (!create?.phone_number || create.phone_number.length === 0) &&
                            <span className="text-red-400 text-xs">{t("error_phone")}</span>
                        }
                    </div>
                </div>

                <div className="flex flex-col gap-2">
                    <div className="flex flex-row gap-2 items-center">
                        <span className="text-right flex-none">{t("address")}:</span>
                        <div className="w-full items-center">
                            <InputEditing
                                placeholder={t("detailed_address") || ""}
                                onChange={(value) => create.address = value}
                                value={create.address}
                            />
                            {isValidate && (!create?.address) &&
                                <span className="text-red-400 text-xs">{t("error_address")}</span>
                            }

                        </div>
                    </div>
                    <SelectCityDistrictWard
                        placeholder={t("province_city_district_ward")!}
                        onSelect={(province, district, ward) => {
                            create!.district = district.name
                            create!.province = province.name
                            create!.ward = ward.name
                            create.province_gso_id = district.gso_id
                            create.district_gso_id = province.gso_id
                            create.ward_gso_id = ward.gso_id

                        }}
                        provinceProps={create?.province}
                        districtProps={create?.district}
                        wardProps={create?.ward}
                        displayValue={create?.province ? `${create?.province} - ${create?.district} - ${create?.ward}` : undefined}
                    />
                    {isValidate && (!create!.district || !create!.province || !create!.ward) &&
                        <span className="text-red-400 text-xs">{t("error_address")}</span>
                    }
                </div>
                <div className="flex flex-row space-x-4 items-center">
                    <span className="text-right flex-none">{t("address_type")}:</span>
                    <RadioGroup
                        size="xs"
                        primary
                        onChange={(value) => create.type = value}
                        value={create.type}
                        data={[
                            {
                                value: TypeAddress.HOME,
                                label: t("home"),
                            },
                            {
                                value: TypeAddress.OFFICE,
                                label: t("office"),
                            }
                        ]}
                    />
                </div>
                <div className="flex flex-row space-x-4">
                    <CheckBox
                        size="md"
                        label={t("default")!}
                        checked={Boolean(create.is_default)}
                        onChange={(value) => create.is_default = value}
                    />
                </div>
            </div>
        </div>
        <div className="flex flex-row items-center justify-between py-2 px-4 border-t">
            <div />
            <div className="flex flex-row space-x-3">
                <ButtonBase
                    onClick={() => close(false)}
                    label={t("cancel")!} size="xs" />
                <ButtonBase
                    label={t("submit")!} size="xs"
                    template="ActionBlue" iconLeft="add-outline"
                    onClick={updateItem ? onUpdate : onSubmit}
                />
            </div>
        </div>
    </div>
})

