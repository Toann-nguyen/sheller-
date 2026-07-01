import { AddressModel, TypeAddress } from "core-model";
import { useDetailOrderContext } from "core-modules";
import { observer } from "mobx-react";
import { useEffect, useState } from "react";
import { useTranslation } from "react-i18next";
import { hideLoading, showLoading } from "web-common";
import { ButtonBase, CheckBox, IconBase, InputEditing, RadioGroup, Toast } from "web-components";
import { SelectAdress } from "web-container";
interface IProps {
    close: () => void;
    onList: () => void;
    updateItem?: AddressModel;
}

export const CreateAddress = observer(({ updateItem, close, onList }: IProps) => {
    const [t] = useTranslation('address')
    const { data, loading, createAddress, updateAddress } = useDetailOrderContext();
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
            let res = await updateAddress(create);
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
            <span className="text-lg font-medium">{updateItem ? t("update_new") : t("create_new")}</span>
            <button onClick={close}>
                <IconBase icon="close-outline" size={"16px"} />
            </button>
        </div>
        <div className="min-h-[300px]">
            <div className="flex flex-col max-h-[500px] overflow-y-auto space-y-2 p-4">
                <div className="flex flex-row space-x-4">
                    <span className="w-[120px] text-right flex-none">{t("name")}</span>
                    <div className="w-full">
                        <InputEditing
                            onChange={(value) => create.name = value}
                            value={create.name}
                        />
                        {isValidate && (!create?.name || create.name.length === 0) &&
                            <span className="text-red-400 text-xs">{t("error_fullname")}</span>
                        }
                    </div>

                </div>
                <div className="flex flex-row space-x-4">
                    <span className="w-[120px] text-right flex-none">{t("phone_number")}</span>
                    <div className="w-full">
                        <InputEditing
                            onChange={(value) => create.phone_number = value}
                            value={create.phone_number}
                        />
                        {isValidate && (!create?.phone_number || create.phone_number.length === 0) &&
                            <span className="text-red-400 text-xs">{t("error_phone")}</span>
                        }
                    </div>

                </div>
                <div className="flex flex-row space-x-4">
                    <span className="w-[120px] text-right flex-none">{t("province")}</span>
                    <div className="w-full">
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
                    <span className="w-[120px] text-right flex-none">{t("district")}</span>
                    <div className="w-full">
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
                    <span className="w-[120px] text-right flex-none">{t("ward")}</span>
                    <div className="w-full">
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
                    <span className="w-[120px] text-right flex-none">{t("address")}</span>
                    <div className="w-full">
                        <InputEditing
                            onChange={(value) => create.address = value}
                            value={create.address}
                        />
                        {isValidate && (!create?.address) &&
                            <span className="text-red-400 text-xs">{t("error_address")}</span>
                        }
                    </div>
                </div>
                <div className="flex flex-row space-x-4">
                    <span className="w-[120px] text-right flex-none">{t("address_type")}</span>
                    <RadioGroup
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
                    <span className="w-[120px] text-right flex-none"></span>
                    <CheckBox label={t("default")!}
                        checked={Boolean(create.is_default)}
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

