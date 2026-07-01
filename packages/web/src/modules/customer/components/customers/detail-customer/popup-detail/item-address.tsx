import { mdiCheckCircleOutline, mdiDotsVertical, mdiHome, mdiMapMarkerOutline, mdiOfficeBuilding } from "@mdi/js";
import { Icon } from "@mdi/react";
import { Dropdown, Modal } from "antd";
import { AddressModel, CustomerModel, TypeAddress } from "core-model";
import { ContactAPI } from "core-server";
import { observer } from "mobx-react";
import { useReducer, useState } from "react";
import { useTranslation } from "react-i18next";
import { AddAddress } from "src/modules/customer/containers/modal-detail-customer/add-address-customer";
import { Colors } from "web-assets";
import { hideLoading, showLoading } from "web-common";
import { Toast } from "web-components";
const { confirm } = Modal;
interface IProps {
    item: AddressModel;
    contact?: CustomerModel;
    refresh: () => void;
}
export const ItemAddressContact = observer(({ item, contact, refresh, }: IProps) => {
    const [t, i18n, ready] = useTranslation('contact', { keyPrefix: 'detail_contact' });
    const [isAddOrEdit, setIsAddOrEdit] = useState<boolean>(false);
    const [, forceUpdate] = useReducer(x => x + 1, 0);
    const onDelete = () => {
        confirm({
            title: t("warning"),
            content: t("warning_message"),
            async onOk() {
                showLoading()
                let res = await ContactAPI.deleteAddress(item.id);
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

    const updateDefault = async () => {
        showLoading()
        let res = await ContactAPI.updateAddress({ ...item, is_default: 1 });
        hideLoading();
        if (res.Status) {
            refresh();
        } else {
            Toast(res.Message, "error")
        }
    }

    if (isAddOrEdit) {
        return <AddAddress
            itemUpdate={item}
            contact={contact}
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

    return <div className="p-3 w-full border-b">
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
        <div className="flex flex-row justify-between">
            <div className="flex flex-col justify-start items-start">
                <div className="flex flex-row gap-2">
                    <span className="text-gray-700">{item.address},</span>
                    <span className="text-gray-700">{item.ward}, {item.district}, {item.province}</span>
                </div>
                <div className="flex flex-row mt-2 items-center space-x-1 px-2 py-1 rounded-full border border-blue-600 text-blue-600">
                    <Icon path={typeObject?.icon!} size={"16px"} />
                    <span>{typeObject?.name}</span>
                </div>
            </div>
            <div className="w-1/3 pr-10 flex flex-row justify-end items-center space-x-2">
                <button onClick={updateDefault}>
                    <Icon path={mdiCheckCircleOutline} size={"20px"} color={Boolean(item.is_default) ? Colors.green[400] : Colors.gray[500]} />
                </button>
            </div>
        </div>
    </div >
})