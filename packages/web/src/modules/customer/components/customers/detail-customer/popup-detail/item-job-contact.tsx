import { mdiDotsVertical } from "@mdi/js";
import { Icon } from "@mdi/react";
import { Dropdown, Modal } from "antd";
import { CustomerJobModel, CustomerModel } from "core-model";
import { CustomerAPI } from "core-server";
import moment from "moment";
import { useState } from "react";
import { useTranslation } from "react-i18next";
import { AddCompanyCustomer } from "src/modules/customer/containers/modal-detail-customer/add-company-customer";
import { hideLoading, showLoading } from "web-common";
import { IconBase, Toast } from "web-components";
const { confirm } = Modal;
interface IProps {
    item: CustomerJobModel;
    customer?: CustomerModel;
    refresh: () => void;
    dataLength?: number;
}
export const ItemJobContact = ({ item, customer, refresh, dataLength }: IProps) => {
    const [t, i18n, ready] = useTranslation('contact', { keyPrefix: 'detail_contact' });
    const [isAddOrEdit, setIsAddOrEdit] = useState<boolean>(false);

    const onDelete = () => {
        confirm({
            title: t("warning"),
            content: t("warning_message"),
            async onOk() {
                showLoading()
                let res = await CustomerAPI.deleteJob(customer?.id!, item.id);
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
        let res = await CustomerAPI.updateJob(customer?.id!, item?.id, { ...item, is_default: 1 });
        hideLoading();
        if (res.Status) {
            refresh()
        }
    }

    if (isAddOrEdit) {
        return <AddCompanyCustomer
            itemUpdate={item}
            customer={customer}
            onRefresh={function (): void {

            }}
            dataLength={dataLength}
            close={() => setIsAddOrEdit(false)}
            isShowClose={true}
        />
    }

    return <div className="p-3 w-full border-b">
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
        <div className="flex flex-row justify-between">
            <div className="flex flex-col">
                {item.email &&
                    <div className="flex flex-row space-x-2 items-center">
                        <IconBase icon="mail-outline" size={16} />
                        <span>{item.email}</span>
                    </div>
                }
                <div className="flex flex-row space-x-2 items-center">
                    <IconBase icon="location-outline" size={16} />
                    <span>{item.address}, {item.ward}, {item.district}, {item.province}</span>
                </div>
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
            </div>
            <div className="w-1/3 pr-10 flex flex-col justify-end items-end space-x-2">
                <div>
                    {item.is_default === 1 &&
                        <span className="text-blue-400">{t("default")}</span>
                    }
                </div>
                <span>{item.position}</span>
            </div>
        </div>
    </div >
}