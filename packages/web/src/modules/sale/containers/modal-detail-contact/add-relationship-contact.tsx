import classNames from "classnames";
import { ContactRelationModel, ContactRelationType } from "core-model";
import { useContactDetailContext } from "core-modules";
import { ContactAPI, CustomerAPI } from "core-server";
import { observer } from "mobx-react";
import moment from "moment";
import { useEffect, useState } from "react";
import { useTranslation } from "react-i18next";
import { hideLoading, showLoading } from "web-common";
import { ButtonBase, CheckBox, DatePickerAnt, Toast } from "web-components";
import { SelectCityDistrictWard } from "web-container";

interface ICreateProps {
    onRefresh: () => void;
    close: () => void;
    isShowClose?: boolean;
    itemUpdate?: ContactRelationModel;
}

export const AddRelationshipContact = observer(({ onRefresh, close, isShowClose, itemUpdate }: ICreateProps) => {
    const [t, i18n, ready] = useTranslation('contact', { keyPrefix: 'detail_contact' });
    const [dataCreate, setDataCreate] = useState<ContactRelationModel>(new ContactRelationModel());
    const [isValidate, setIsValidate] = useState(true);
    const { detail, type } = useContactDetailContext();
    useEffect(() => {
        if (itemUpdate) {
            let data = new ContactRelationModel();
            let newItemUpdate = JSON.parse(JSON.stringify(itemUpdate))
            data.id = newItemUpdate.id;
            data.name = newItemUpdate.name;
            data.type = newItemUpdate.type;
            data.phone_number = newItemUpdate.phone_number;
            data.email = newItemUpdate.email;
            data.close_rate = newItemUpdate.close_rate;
            data.relation_start_at = newItemUpdate.relation_start_at;
            data.relation_end_at = newItemUpdate.relation_end_at;
            data.facebook = newItemUpdate.facebook;
            data.zalo = newItemUpdate.zalo;
            data.note = newItemUpdate.note;
            data.address = newItemUpdate.address;
            data.district = newItemUpdate.district;
            data.district_gso_id = newItemUpdate.district_gso_id;
            data.province = newItemUpdate.province;
            data.province_gso_id = newItemUpdate.province_gso_id;
            data.ward = newItemUpdate.ward;
            data.ward_gso_id = newItemUpdate.ward_gso_id;

            setDataCreate(data);
        }
    }, [itemUpdate])
    let data = [
        {
            id: ContactRelationType.FAMILY,
            label: t("family"),
        },
        {
            id: ContactRelationType.FRIEND,
            label: t("friend"),
        },
        {
            id: ContactRelationType.COUPLE,
            label: t("couple"),
        },
        {
            id: ContactRelationType.COLLEAGUE,
            label: t("colleague"),
        },
        {
            id: ContactRelationType.CHILDREN,
            label: t("children"),
        },
        {
            id: ContactRelationType.PARENT,
            label: t("parent"),
        },
    ]

    const onSave = async () => {
        let isValidate = true;
        if (isValidate && !dataCreate.name) {
            isValidate = false;
        }
        setIsValidate(isValidate);
        if (!isValidate) {
            return;
        }
        showLoading()
        let res;
        if (type === "CONTACT") {
            res = await ContactAPI.createRelationship(detail?.id!, dataCreate);
        } else {
            res = await CustomerAPI.createRelationship(detail?.id!, dataCreate);
        }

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
        if (isValidate && !dataCreate.name) {
            isValidate = false;
        }
        setIsValidate(isValidate);
        if (!isValidate) {
            return;
        }
        showLoading()
        let res;
        if (type === "CONTACT") {
            res = await ContactAPI.updateRelationship(detail?.id!, itemUpdate?.id, dataCreate);
        } else {
            res = await CustomerAPI.updateRelationship(detail?.id!, itemUpdate?.id, dataCreate);
        }
        hideLoading()
        if (res.Status) {
            itemUpdate!.name = dataCreate.name;
            itemUpdate!.type = dataCreate.type;
            itemUpdate!.phone_number = dataCreate.phone_number;
            itemUpdate!.email = dataCreate.email;
            itemUpdate!.close_rate = dataCreate.close_rate;
            itemUpdate!.relation_start_at = dataCreate.relation_start_at;
            itemUpdate!.relation_end_at = dataCreate.relation_end_at;
            itemUpdate!.facebook = dataCreate.facebook;
            itemUpdate!.zalo = dataCreate.zalo;
            itemUpdate!.note = dataCreate.note;
            itemUpdate!.address = dataCreate.address;
            itemUpdate!.district = dataCreate.district;
            itemUpdate!.district_gso_id = dataCreate.district_gso_id;
            itemUpdate!.province = dataCreate.province;
            itemUpdate!.province_gso_id = dataCreate.province_gso_id;
            itemUpdate!.ward = dataCreate.ward;
            itemUpdate!.ward_gso_id = dataCreate.ward_gso_id;
            
            setDataCreate(new ContactRelationModel());
            close();
            Toast(res.Message, "success");
        } else {
            Toast(res.Message, "error");
        }
    }

    return <div className="flex flex-col space-y-2 p-3 bg-gray-50">
        <div className="flex flex-row space-x-2 w-full">
            <span className="w-[150px] flex-none text-right text-gray-900">{t("fullname")}:</span>
            <input
                value={dataCreate.name}
                onChange={(e) => {
                    dataCreate.name = e.target.value;
                }}
                placeholder={t("enter_fullname")!}
                className="px-0 mx-0 text-gray-700 bg-transparent w-full focus:outline-none border-b border-gray-200"
            />
        </div>
        {!isValidate && !dataCreate.name &&
            <div className="flex flex-row w-full space-x-2">
                <span className="w-[150px]" />
                <span className="text-red-400">{t("please_enter_name")}</span>
            </div>
        }
        <div className="flex flex-row space-x-2 w-full">
            <span className="w-[150px] flex-none text-right text-gray-900"></span>
            <div className="flex flex-row gap-x-2">
                {data.map((item, index) => {
                    return <div key={index}
                        onClick={() => {
                            dataCreate.type = item.id;
                        }}
                        className={classNames("cursor-pointer flex flex-row items-center  rounded-full px-2 py-0.5",
                            { "bg-blue-50 text-blue-600": dataCreate.type === item.id },
                            { "bg-gray-100": dataCreate.type !== item.id }
                        )}>
                        <span>{item.label}</span>
                    </div>
                })}
            </div>
        </div>
        <div className="flex flex-row space-x-2 w-full">
            <div className="flex flex-row space-x-2">
                <span className="w-[150px] flex-none text-right text-gray-900">{t("mobile")}:</span>
                <input
                    value={dataCreate.phone_number}
                    onChange={(e) => {
                        dataCreate.phone_number = e.target.value;
                    }}
                    placeholder={t("enter_phone")!}
                    className="px-0 mx-0 bg-transparent text-gray-700 w-full focus:outline-none border-b border-gray-200"
                />
            </div>
            <div className="flex flex-row space-x-2">
                <span className="w-[150px] flex-none text-right text-gray-900">Email:</span>
                <input
                    value={dataCreate.email}
                    onChange={(e) => {
                        dataCreate.email = e.target.value;
                    }}
                    placeholder={t("enter_email")!}
                    className="px-0 mx-0 bg-transparent text-gray-700 w-full focus:outline-none border-b border-gray-200"
                />
            </div>
        </div>
        <div className="flex flex-row space-x-2 w-full items-center">
            <span className="w-[150px] flex-none text-right text-gray-900">{t("address")}:</span>
            <input className="focus:outline-none border-b bg-transparent w-full text-lmd"
                placeholder={t("enter_address")!}
                autoFocus
                value={dataCreate.address}
                onChange={(e) => dataCreate.address = e.target.value}
            />
        </div>
        <div className="flex flex-row space-x-2 w-full items-center">
            <span className="w-[150px] flex-none text-right text-gray-900" />
            <SelectCityDistrictWard
                placeholder={t("select_province")!}
                onSelect={(province, district, ward) => {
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
        <div className="flex flex-row space-x-2 w-full items-center">
            <span className="w-[150px] flex-none text-right text-gray-900">{t("relationship_level")}:</span>
            <div className="flex flex-row gap-x-1">
                {Array.from({ length: 10 }).map((item, index) => {
                    return <div className={classNames("w-6 h-3 cursor-pointer",
                        { "bg-gray-100": dataCreate.close_rate < index + 1 },
                        { "bg-red-400": dataCreate.close_rate && dataCreate.close_rate < 5 && dataCreate.close_rate >= index + 1 },
                        { "bg-orange-300": dataCreate.close_rate && dataCreate.close_rate >= 5 && dataCreate.close_rate < 8 && dataCreate.close_rate >= index + 1 },
                        { "bg-green-400": dataCreate.close_rate && dataCreate.close_rate >= 8 && dataCreate.close_rate >= index + 1 },
                    )}
                        key={index}
                        onClick={() => {
                            dataCreate.close_rate = index + 1;
                        }} />
                })}

            </div>
            {dataCreate.close_rate < 5 &&
                <span>{t("unfriendly")}</span>
            }
            {dataCreate.close_rate >= 5 && dataCreate.close_rate < 8 &&
                <span>{t("normal")}</span>
            }
            {dataCreate.close_rate >= 8 &&
                <span>{t("intimate")}</span>
            }
        </div>
        <div className="flex flex-row space-x-2 w-full">
            <div className="flex flex-row items-center">
                <span className="w-[150px] flex-none text-right text-gray-900">{t("start")}:</span>
                <div>
                    <DatePickerAnt placeholder="DD/MM/YYYY" format={"DD/MM/YYYY"}
                        inputClassName="bg-transparent"
                        value={dataCreate.relation_start_at ? moment(dataCreate.relation_start_at) : undefined}
                        onChange={(date) => {
                            dataCreate.relation_start_at = date?.format("YYYY-MM-DD");
                        }}
                        clearIcon={false}
                    />
                </div>
                <CheckBox label={t("unknow")!} size="xs"
                    checked={!dataCreate.relation_start_at}
                    onChange={(value) => {
                        if (value) {
                            dataCreate.relation_start_at = undefined;
                        } else {
                            dataCreate.relation_start_at = moment().format("YYYY-MM-DD");
                        }
                    }}
                />
            </div>
            <div className="flex flex-row items-center">
                <span className="w-[150px] flex-none text-right text-gray-900">{t("end")}:</span>
                <div>
                    <DatePickerAnt placeholder="DD/MM/YYYY" format={"DD/MM/YYYY"}
                        inputClassName="bg-transparent"
                        value={dataCreate.relation_end_at ? moment(dataCreate.relation_end_at) : undefined}
                        onChange={(date) => {
                            dataCreate.relation_end_at = date?.format("YYYY-MM-DD");
                        }}
                        clearIcon={false}
                    />
                </div>
                <CheckBox label={t("unknow")!} size="xs"
                    checked={!dataCreate.relation_end_at}
                    onChange={(value) => {
                        if (value) {
                            dataCreate.relation_end_at = undefined;
                        } else {
                            dataCreate.relation_end_at = moment().format("YYYY-MM-DD");
                        }
                    }}
                />
            </div>
        </div>
        <div className="flex flex-row space-x-2 w-full">
            <span className="w-[150px] flex-none text-right text-gray-900">Facebook:</span>
            <input
                value={dataCreate.facebook}
                onChange={(e) => {
                    dataCreate.facebook = e.target.value;
                }}
                placeholder={t("enter_facebook")!}
                className="px-0 mx-0 bg-transparent text-gray-700 w-full focus:outline-none border-b border-gray-200"
            />
        </div>
        <div className="flex flex-row space-x-2 w-full">
            <span className="w-[150px] flex-none text-right text-gray-900">Zalo:</span>
            <input
                value={dataCreate.zalo}
                onChange={(e) => {
                    dataCreate.zalo = e.target.value;
                }}
                placeholder={t("enter_zalo")!}
                className="px-0 mx-0 bg-transparent text-gray-700 w-full focus:outline-none border-b border-gray-200"
            />
        </div>
        <div className="flex flex-row space-x-2 w-full">
            <span className="w-[150px] flex-none text-right text-gray-900">{t("note")}:</span>
            <input
                value={dataCreate.note}
                onChange={(e) => {
                    dataCreate.note = e.target.value;
                }}
                placeholder={t("enter_note")!}
                className="px-0 mx-0 bg-transparent text-gray-700 w-full focus:outline-none border-b border-gray-200"
            />
        </div>
        <div className="border-t py-2 flex flex-row items-center justify-end space-x-2">
            {isShowClose &&
                <ButtonBase label={t("cancel")!} size="xs" onClick={close} template="ActionBgNone"
                />
            }
            <ButtonBase label={t("save")!} size="xs" template="ActionBlueOutline"
                onClick={itemUpdate ? onUpdate : onSave}
            />
        </div>
    </div >
})