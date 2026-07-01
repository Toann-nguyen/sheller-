import { mdiDotsVertical, mdiHome, mdiMapMarkerOutline, mdiOfficeBuilding } from "@mdi/js";
import { Icon } from "@mdi/react";
import { Dropdown, Modal } from "antd";
import { AddressModel, TYPE_CONTACT_SELECT, TypeAddress } from "core-model";
import { useContactDetailContext } from "core-modules";
import { ContactAPI } from "core-server";
import { observer } from "mobx-react";
import { useState } from "react";
import { useTranslation } from "react-i18next";
import { AddAddress } from "src/modules/sale/containers/modal-detail-contact/add-address-contact";
import { Colors } from "web-assets";
import { hideLoading, showLoading } from "web-common";
import { IconBase, Toast } from "web-components";
const { confirm } = Modal;
interface IProps {
    item: AddressModel;
    refresh: () => void;
    onSelected?: (value: any, type?: TYPE_CONTACT_SELECT) => void;
}
export const ItemAddressContact = observer(({ item, refresh, onSelected }: IProps) => {
    const [t, i18n, ready] = useTranslation('contact', { keyPrefix: 'detail_contact' });
    const [isAddOrEdit, setIsAddOrEdit] = useState<boolean>(false);
    const { detail } = useContactDetailContext();
    const onDelete = () => {
        confirm({
            title: t("warning"),
            content: t("warning_message"),
            async onOk() {
                showLoading()
                let res = await ContactAPI.deleteAddress(item.id);
                hideLoading();
                if (res.Status) {
                    window.eventEmiter.emit("refreshDetail", { id: detail?.id });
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

    const updateDefault = async () => {
        showLoading()
        let res = await ContactAPI.updateAddress({ ...item, is_default: item.is_default ? 0 : 1 });
        hideLoading();
        if (res.Status) {
            window.eventEmiter.emit("refreshDetail", { id: detail?.id });
            refresh();
        } else {
            Toast(res.Message, "error")
        }
    }

    const onSelect = () => {
        if (!item.phone_number || !item.address || !item.province || !item.district || !item.ward) {
            Toast(t("address_select_error"), "error");
            return;
        }
        if (onSelected)
            onSelected(item, TYPE_CONTACT_SELECT.ADDRESS)
    }

    if (isAddOrEdit) {
        return <AddAddress
            itemUpdate={item}
            onRefresh={refresh}
            close={() => setIsAddOrEdit(false)}
        />
    }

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

    let typeObject = dataChip.find(x => x.id === item.type);

    return <div className="p-3 w-full border-b group">
        <div className="flex flex-row items-center justify-between">
            <div className="flex flex-row ">
                <span className="text-gray-700">{item.name}</span>
                <span className="text-gray-700 mx-2">-</span>
                <span className="text-gray-700">{item.phone_number}</span>
            </div>
            <Dropdown
                trigger={['click']}
                menu={{
                    items: [
                        {
                            key: 2,
                            label: t("set_default"),
                            onClick: () => {
                                updateDefault();
                            },
                            disabled: item.is_default === 1,
                        },
                        {
                            key: 0, label: t("edit"), onClick: () => {
                                setIsAddOrEdit(true)
                            }
                        },
                        {
                            key: 1, label: t("delete"), onClick: () => {
                                onDelete()
                            }
                        },
                    ]
                }}>
                <button>
                    <Icon path={mdiDotsVertical} size={"16px"} />
                </button>
            </Dropdown>
        </div>
        <div className="flex flex-row justify-between items-center">
            <div className="flex flex-col justify-start items-start">
                <div className="flex flex-row gap-2">
                    <span className="text-gray-700">{item.address},</span>
                    <span className="text-gray-700">{item.ward}, {item.district}, {item.province}</span>
                </div>
                <div className="flex flex-row items-center space-x-3 mt-2">
                    <div className="flex flex-row items-center space-x-1 px-2 py-1 rounded border border-blue-600 text-blue-600">
                        <Icon path={typeObject?.icon!} size={"16px"} />
                        <span>{typeObject?.name}</span>
                    </div>
                    {item.is_default === 1 &&
                        <div className="flex flex-row items-center">
                            <IconBase icon="flag-outline" size={16} color={Colors.blue[600]} />
                            <span className="text-blue-600">{t('default_address')}</span>
                        </div>
                    }
                </div>
            </div>
            <div>
                {onSelected &&
                    <button
                        className="group-hover:visible invisible h-8 px-3 border rounded border-blue-600"
                        onClick={() => onSelect()}>
                        <span className="text-blue-600">{t("select_address")}</span>
                    </button>
                }
            </div>
        </div>
    </div>
})