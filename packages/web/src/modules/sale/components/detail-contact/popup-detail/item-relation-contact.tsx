import { mdiDotsVertical } from "@mdi/js";
import { Icon } from "@mdi/react";
import { Dropdown, Modal } from "antd";
import classNames from "classnames";
import { ContactRelationModel, ContactRelationType, TYPE_CONTACT_SELECT } from "core-model";
import { useContactDetailContext } from "core-modules";
import { ContactAPI, CustomerAPI } from "core-server";
import { useState } from "react";
import { useTranslation } from "react-i18next";
import { AddRelationshipContact } from "src/modules/sale/containers/modal-detail-contact/add-relationship-contact";
import { hideLoading, showLoading } from "web-common";
import { Toast } from "web-components";
const { confirm } = Modal;
interface IProps {
    item: ContactRelationModel;
    refresh: () => void;
    onSelected?: (value: any, type?: TYPE_CONTACT_SELECT) => void;
}
export const ItemRelationContact = ({ item, refresh, onSelected }: IProps) => {
    const [t, i18n, ready] = useTranslation('contact', { keyPrefix: 'detail_contact' });
    const [isAddOrEdit, setIsAddOrEdit] = useState<boolean>(false);
    const { detail, type } = useContactDetailContext();
    let dataType = [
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

    const onDelete = () => {
        confirm({
            title: t("warning"),
            content: t("warning_message"),
            async onOk() {
                showLoading()
                let res;
                if (type === "CONTACT")
                    res = await ContactAPI.deleteRelationship(detail?.id!, item.id);
                else {
                    res = await CustomerAPI.deleteRelationship(detail?.id!, item.id);
                }
                hideLoading();
                if (res.Status) {
                    refresh();
                } else {
                    Toast(res.Message, "error")
                }
            },
            onCancel() {
                console.log('Cancel');
            },
        });

    }

    const onSelect = () => {
        if (!item.phone_number || !item.address || !item.province || !item.district || !item.ward) {
            Toast(t("relationship_error"), "error");
            return;
        }
        onSelected && onSelected(item, TYPE_CONTACT_SELECT.RELATIONSHIP);
    }

    if (isAddOrEdit) {
        return <AddRelationshipContact
            itemUpdate={item}
            onRefresh={function (): void {
            }}
            close={() => setIsAddOrEdit(false)}
            isShowClose={true}
        />
    }

    return <div className="p-3 w-full border-b group hover:shadow-md" >
        <div className="flex flex-row space-x-4 items-center relative">
            <div className="flex flex-row items-center space-x-1">
                <span className="text-llg text-gray-900 font-medium">{item?.name}</span>
                <span>|</span>
                <div className={classNames("flex flex-row space-x-2 items-center",
                    {
                        "text-red-300": !item?.phone_number,
                        "text-gray-900": !item?.phone_number,
                    }
                )}>
                    <span>{item?.phone_number || t("no_phone")}</span>
                </div>
            </div>
            <Dropdown
                trigger={['click']}
                menu={{
                    items: [
                        {
                            key: 0, label: t("edit"), onClick: () => {
                                setIsAddOrEdit(true)
                            }
                        },
                        {
                            key: 1, label: t("delete"), onClick: () => {
                                onDelete();
                            }
                        },
                    ]
                }}>
                <button className="absolute right-0">
                    <Icon path={mdiDotsVertical} size={"16px"} />
                </button>
            </Dropdown>
        </div>
        <div className="flex flex-row justify-between items-center">
            <div className="flex flex-col w-1/2">
                {item.address ?
                    <div className="flex flex-col">
                        <span>{item.address}</span>
                        <span>{item.ward}, {item.district}, {item.province}</span>
                    </div>
                    :
                    <span className="text-red-300">{t("no_address")}</span>
                }
                <div className="bg-blue-50 rounded-full self-start px-2 py-0.5">
                    <span className="text-blue-400">{dataType.find(x => x.id === item.type)?.label}</span>
                </div>
            </div>
            <div>
                {onSelected &&
                    <button
                        className="group-hover:visible invisible h-8 px-3 border rounded border-blue-600"
                        onClick={onSelect}>
                        <span className="text-blue-600">{t("select_people")}</span>
                    </button>
                }
            </div>
            {/* <div className="flex flex-row space-x-2 items-center">
                <div className="flex flex-row gap-x-1">
                    {Array.from({ length: 10 }).map((el, index) => {
                        return <div className={classNames("w-4 h-2 cursor-pointer",
                            { "bg-gray-100": item.close_rate < index + 1 },
                            { "bg-red-400": item.close_rate && item.close_rate < 5 && item.close_rate >= index + 1 },
                            { "bg-orange-300": item.close_rate && item.close_rate >= 5 && item.close_rate < 8 && item.close_rate >= index + 1 },
                            { "bg-green-400": item.close_rate && item.close_rate >= 8 && item.close_rate >= index + 1 },
                        )}
                            key={index}
                        />
                    })}

                </div>
                <div className="">
                    {item.close_rate < 5 &&
                        <span className="">{t("unfriendly")}</span>
                    }
                    {item.close_rate >= 5 && item.close_rate < 8 &&
                        <span className="">{t("normal")}</span>
                    }
                    {item.close_rate >= 8 &&
                        <span className="">{t("intimate")}</span>
                    }
                </div>
            </div> */}

            {/* <div className="w-1/3 flex flex-row justify-end items-end space-x-2">
                <img src="/images/icons-new/icon-facebook.png" className="w-5 h-5 flex-none rounded" />
                <img src="/images/icons-new/icon-zalo.png" className="w-5 h-5 flex-none  rounded" />
            </div> */}
        </div>
    </div>
}