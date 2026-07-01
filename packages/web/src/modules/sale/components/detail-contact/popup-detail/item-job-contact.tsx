import { mdiDotsVertical } from "@mdi/js";
import { Icon } from "@mdi/react";
import { Dropdown, Modal } from "antd";
import { ContactJobModel, TYPE_CONTACT_SELECT } from "core-model";
import { useContactDetailContext } from "core-modules";
import { ContactAPI, CustomerAPI } from "core-server";
import moment from "moment";
import { useState } from "react";
import { useTranslation } from "react-i18next";
import { AddCompanyContact } from "src/modules/sale/containers/modal-detail-contact/add-company-contact";
import { Colors } from "web-assets";
import { hideLoading, showLoading } from "web-common";
import { IconBase, Toast } from "web-components";
const { confirm } = Modal;
interface IProps {
    item: ContactJobModel;
    refresh: () => void;
    dataLength?: number;
    onSelected?: (value: any, type?: TYPE_CONTACT_SELECT) => void;
}
export const ItemJobContact = ({ item, refresh, dataLength, onSelected }: IProps) => {
    const [t, i18n, ready] = useTranslation('contact', { keyPrefix: 'detail_contact' });
    const [isAddOrEdit, setIsAddOrEdit] = useState<boolean>(false);
    const { detail, type } = useContactDetailContext();
    const onDelete = () => {
        confirm({
            title: t("warning"),
            content: t("warning_message"),
            async onOk() {
                showLoading()
                let res;
                if (type === "CONTACT")
                    res = await ContactAPI.deleteJob(detail?.id!, item.id);
                else
                    res = await CustomerAPI.deleteJob(detail?.id!, item.id);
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

    const onSetDefault = async () => {
        showLoading();
        let res;
        if (type === "CONTACT")
            res = await ContactAPI.updateJob(detail?.id!, item?.id, { ...item, is_default: 1 });
        else
            res = await CustomerAPI.updateJob(detail?.id!, item?.id, { ...item, is_default: 1 });
        hideLoading();
        if (res.Status) {
            refresh()
        }
    }

    const onSelect = () => {
        if (!item.address || !item.province || !item.district || !item.ward || !item.phone_number) {
            Toast(t("company_select_error"), "error");
            return;
        }
        onSelected && onSelected(item, TYPE_CONTACT_SELECT.COMPANY);
    }


    if (isAddOrEdit) {
        return <AddCompanyContact
            itemUpdate={item}
            onRefresh={function (): void {

            }}
            dataLength={dataLength}
            close={() => setIsAddOrEdit(false)}
            isShowClose={true}
        />
    }

    return <div className="p-3 w-full border-b group hover:shadow-md" >
        <div className="flex flex-row items-center justify-between">
            <span className="text-llg font-medium">{item.company_name} - {item.tax_code}</span>
            <Dropdown
                trigger={['click']}
                menu={{
                    items: [
                        {
                            key: 0,
                            label: t("set_default"),
                            onClick: () => {
                                onSetDefault();
                            },
                            disabled: item.is_default === 1 ? true : false
                        },
                        {
                            key: 1, label: t("edit"), onClick: () => {
                                setIsAddOrEdit(true)
                            }
                        },
                        {
                            key: 2, label: t("delete"), onClick: () => {
                                onDelete();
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
            <div className="flex flex-col w-2/3">
                {item.phone_number ?
                    <span>{item.phone_number}</span>
                    :
                    <span className="text-red-300">{t("no_phone")}</span>
                }
                {item.email &&
                    <span>{item.email}</span>
                }
                {item.address && item.province && item.district && item.ward ?
                    <>
                        <span>{item.address}</span>
                        <span>{item.ward}, {item.district}, {item.province}</span>
                    </>
                    :
                    <span className="text-red-300">{t("no_address")}</span>
                }

                <div className="flex flex-row space-x-2">
                    {item.start_work &&
                        <div className="flex flex-row space-x-2 items-center">
                            <IconBase icon="clock-outline" size={16} />
                            <span>{moment(item.start_work).format('DD/MM/YYYY')}</span>
                        </div>
                    }
                    {item.end_work &&
                        <>
                            <span>-</span>
                            <div className="flex flex-row space-x-2 items-center">
                                <IconBase icon="clock-outline" size={16} />
                                <span>{moment(item.end_work).format('DD/MM/YYYY')}</span>
                            </div>
                        </>
                    }
                </div>
                {item.is_default === 1 &&
                    <div className="flex flex-row items-center space-x-1">
                        <IconBase icon="flag-outline" size={16} color={Colors.blue[600]} />
                        <span className="text-blue-600">{t("default")}</span>
                    </div>
                }
            </div>
            <div>
                {onSelected &&
                    <button
                        className="group-hover:visible invisible h-8 px-3 border rounded border-blue-600"
                        onClick={onSelect}>
                        <span className="text-blue-600">{t("select_company")}</span>
                    </button>
                }
            </div>
        </div>
    </div >
}