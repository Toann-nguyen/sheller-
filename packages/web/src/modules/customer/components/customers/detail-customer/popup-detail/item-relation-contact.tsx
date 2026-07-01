import { mdiDotsVertical } from "@mdi/js";
import { Icon } from "@mdi/react";
import { Dropdown, Modal } from "antd";
import classNames from "classnames";
import { ContactRelationModel, ContactRelationType, CustomerModel } from "core-model";
import { CustomerAPI } from "core-server";
import moment from "moment";
import { useState } from "react";
import { useTranslation } from "react-i18next";
import { AddRelationshipCustomer } from "src/modules/customer/containers/modal-detail-customer/add-relationship-customer";
import { hideLoading, showLoading } from "web-common";
import { IconBase, Toast } from "web-components";
const { confirm } = Modal;
interface IProps {
    item: ContactRelationModel;
    customer?: CustomerModel;
    refresh: () => void;
}
export const ItemRelationContact = ({ item, customer, refresh, }: IProps) => {
    const [t, i18n, ready] = useTranslation('contact', { keyPrefix: 'detail_contact' });
    const [isAddOrEdit, setIsAddOrEdit] = useState<boolean>(false);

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
                let res = await CustomerAPI.deleteRelationship(customer?.id!, item.id);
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

    if (isAddOrEdit) {
        return <AddRelationshipCustomer
            itemUpdate={item}
            customer={customer}
            onRefresh={function (): void {

            }}
            close={() => setIsAddOrEdit(false)}
            isShowClose={true}
        />
    }


    return <div className="p-3 w-full border-b" >
        <div className="flex flex-row space-x-4 items-center relative">
            <span className="text-lmd font-medium">{item?.name}</span>
            <div className="bg-blue-50 rounded-full px-2 py-0.5">
                <span className="text-blue-400">{dataType.find(x => x.id === item.type)?.label}</span>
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
        <div className="flex flex-row justify-between">
            <div className="flex flex-col w-1/3">
                {item.phone_number &&
                    <div className="flex flex-row space-x-2 items-center">
                        <IconBase icon="call-outline" size={16} />
                        <span>{item.phone_number}</span>
                    </div>
                }
                {item.email &&
                    <div className="flex flex-row space-x-2 items-center">
                        <IconBase icon="mail-outline" size={16} />
                        <span>{item.email}</span>
                    </div>
                }
                <div className="flex flex-row items-center space-x-2">
                    {item.relation_start_at &&
                        <div className="flex flex-row space-x-2 items-center">
                            <IconBase icon="clock-outline" size={16} />
                            <span>{moment(item.relation_start_at).format("DD/MM/YYYY")}</span>
                        </div>
                    }
                    {item.relation_end_at &&
                        <>
                            <span>-</span>
                            <div className="flex flex-row space-x-2 items-center">
                                <IconBase icon="clock-outline" size={16} />
                                <span>{moment(item.relation_end_at).format("DD/MM/YYYY")}</span>
                            </div>
                        </>
                    }
                </div>
            </div>
            <div className="flex flex-row space-x-2 items-center">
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
            </div>

            <div className="w-1/3 flex flex-row justify-end items-end space-x-2">
                <img src="/images/icons-new/icon-facebook.png" className="w-5 h-5 flex-none rounded" />
                <img src="/images/icons-new/icon-zalo.png" className="w-5 h-5 flex-none  rounded" />
            </div>
        </div>
    </div>
}