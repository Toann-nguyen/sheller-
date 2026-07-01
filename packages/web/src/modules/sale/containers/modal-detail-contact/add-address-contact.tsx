import { mdiHome, mdiMapMarkerOutline, mdiOfficeBuilding } from "@mdi/js";
import { Icon } from "@mdi/react";
import classNames from "classnames";
import { AddressModel, TypeAddress } from "core-model";
import { useContactDetailContext } from "core-modules";
import { ContactAPI } from "core-server";
import { observer } from "mobx-react";
import { useEffect, useState } from "react";
import { useTranslation } from "react-i18next";
import { hideLoading, showLoading } from "web-common";
import { ButtonBase, Toast } from "web-components";
import { SelectCityDistrictWard } from "web-container";
interface IAddProps {
    close: () => void;
    onRefresh: () => void;
    itemUpdate?: AddressModel;
}
export const AddAddress = observer(({ onRefresh, close, itemUpdate }: IAddProps) => {
    const [t, i18n, ready] = useTranslation('contact', { keyPrefix: 'detail_contact' });
    const [dataCreate, setData] = useState<AddressModel>(new AddressModel());
    const [isValidate, setIsValidate] = useState(true);
    const { detail, type } = useContactDetailContext();
    useEffect(() => {
        if (itemUpdate) {
            let data = new AddressModel();
            let newItemUpdate = JSON.parse(JSON.stringify(itemUpdate))
            Object.assign(data, newItemUpdate);
            setData(data);
        }
    }, [itemUpdate])

    useEffect(() => {
        if (!itemUpdate) {
            dataCreate.name = detail?.fullname;
            dataCreate.phone_number = detail?.phone_number || "";
        }
    }, [itemUpdate])

    let dataChip = [
        {
            id: TypeAddress.HOME,
            icon: mdiHome,
            name: t("home")
        },
        {
            id: TypeAddress.OFFICE,
            icon: mdiOfficeBuilding,
            name: t("official")
        },
        {
            id: TypeAddress.HOMETOWN,
            icon: mdiMapMarkerOutline,
            name: t("home_town")
        }
    ]

    const onSave = async () => {
        let isValidate = true;
        if (isValidate && (!dataCreate.address ||
            !dataCreate.name || !dataCreate.phone_number ||
            !dataCreate.province || !dataCreate.district || !dataCreate.ward)) {
            isValidate = false;
        }


        setIsValidate(isValidate);
        if (!isValidate) {
            return;
        }

        let param = {
            ...dataCreate,
            lead_id: type === "CONTACT" ? detail?.id : undefined,
            customer_id: type === "CUSTOMER" ? detail?.id : undefined
        }
        showLoading()
        let res = await ContactAPI.createAddress(param);
        hideLoading()
        if (res.Status) {
            setData(new AddressModel());
            onRefresh();
            window.eventEmiter.emit("refreshDetail", { id: detail?.id });
            close();
            Toast(res.Message, "success");
        } else {
            Toast(res.Message, "error");
        }
    }

    const onUpdate = async () => {
        let isValidate = true;
        if (isValidate && (!dataCreate.address ||
            !dataCreate.name || !dataCreate.phone_number ||
            !dataCreate.province || !dataCreate.district || !dataCreate.ward)) {
            isValidate = false;
        }
        setIsValidate(isValidate);
        if (!isValidate) {
            return;
        }
        showLoading()
        let param = {
            ...dataCreate,
            lead_id: type === "CONTACT" ? detail?.id : undefined,
            customer_id: type === "CUSTOMER" ? detail?.id : undefined
        }
        let res = await ContactAPI.updateAddress(param);
        hideLoading()
        if (res.Status) {
            setData(new AddressModel());
            onRefresh();
            close();
            Toast(res.Message, "success");
        } else {
            Toast(res.Message, "error");
        }
    }

    return <div className="px-6 pt-3 bg-gray-50 space-y-2">
        <input className="focus:outline-none border-b bg-transparent w-full text-lmd"
            placeholder={t("enter_name")!}
            autoFocus
            value={dataCreate.name}
            onChange={(e) => dataCreate.name = e.target.value}
        />
        {!isValidate && !dataCreate.name &&
            <div className="text-red-500">{t("please_enter_fullName")}</div>
        }
        <input className="focus:outline-none border-b bg-transparent w-full text-lmd"
            placeholder={t("enter_phone")!}
            autoFocus
            value={dataCreate.phone_number}
            onChange={(e) => dataCreate.phone_number = e.target.value}
        />
        {!isValidate && !dataCreate.phone_number &&
            <div className="text-red-500">{t("error_phone_empty")}</div>
        }
        <input className="focus:outline-none border-b bg-transparent w-full text-lmd"
            placeholder={t("enter_address")!}
            autoFocus
            value={dataCreate.address}
            onChange={(e) => dataCreate.address = e.target.value}
        />
        {!isValidate && !dataCreate.address &&
            <div className="text-red-500">{t("please_enter_address")}</div>
        }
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
        {!isValidate && !dataCreate.province &&
            <div className="text-red-500">{t("please_choice_province")}</div>
        }
        <div className="flex flex-row space-x-2">
            {dataChip.map((item, index) =>
                <div key={index}
                    onClick={() => {
                        dataCreate.type = item.id;
                    }}
                    className={classNames("cursor-pointer flex flex-row border rounded-full px-2 py-0.5 items-center space-x-1 ",
                        { "bg-blue-100 text-blue-600": dataCreate.type === item.id },
                        { "text-gray-500": dataCreate.type !== item.id }

                    )}>
                    <Icon path={item.icon} size={"16px"} />
                    <span>{item.name}</span>
                </div>
            )}
        </div>
        <div className="border-t py-2 flex flex-row items-center justify-end space-x-2">
            <ButtonBase label={t("cancel")!} size="xs" onClick={close} template="ActionBgNone" />
            <ButtonBase label={t("save")!} size="xs" template="ActionBlueOutline"
                onClick={itemUpdate ? onUpdate : onSave}
            />
        </div>
    </div>
})