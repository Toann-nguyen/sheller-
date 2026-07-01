import { mdiDotsVertical } from "@mdi/js";
import { Icon } from "@mdi/react";
import { Dropdown, Modal } from "antd";
import { AccountBankingContactModel, BANK_ACCOUNT_TYPE, CustomerModel } from "core-model";
import { BankAccountAPI } from "core-server";
import { useState } from "react";
import { useTranslation } from "react-i18next";
import { AddAccountBankingCustomer } from "src/modules/customer/containers/modal-detail-customer/add-account-customer";
import { hideLoading, showLoading } from "web-common";
import { Toast } from "web-components";
const { confirm } = Modal;
interface IProps {
    item: AccountBankingContactModel;
    customer?: CustomerModel;
    refresh: () => void;
}
export const ItemContactBankAccount = ({ item, customer, refresh, }: IProps) => {
    const [t, i18n, ready] = useTranslation('contact', { keyPrefix: 'detail_contact' });
    const [isAddOrEdit, setIsAddOrEdit] = useState<boolean>(false);

    const onDelete = () => {
        confirm({
            title: t("warning"),
            content: t("warning_message"),
            async onOk() {
                showLoading()
                let res = await BankAccountAPI.deleteBankAccount(item.id);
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

    const dataType = [
        { value: BANK_ACCOUNT_TYPE.PERSONAL, label: t('personal') },
        { value: BANK_ACCOUNT_TYPE.COMPANY, label: t('company') }
    ]

    if (isAddOrEdit) {
        return <AddAccountBankingCustomer
            itemUpdate={item}
            customer={customer}
            onRefresh={refresh}
            close={() => setIsAddOrEdit(false)}
            isShowClose={true}
        />
    }


    return <div className="p-3 w-full flex flex-row border-b gap-5">
        <div className="flex flex-row space-x-4 items-center w-3/5">
            <img
                src={item?.bank_logo}
                alt=""
                className="w-22 h-[46px] border object-cover"

            />
            <div className="flex flex-col space-y-1">
                <div className="flex flex-row space-x-1 items-center">
                    <span className="text-lmd font-medium">{item?.account_number}</span>
                    {item?.is_default === 1 && <div className="bg-blue-50 rounded-full px-2 py-0.5">
                        <span className="text-blue-400">{t("default")}</span>
                    </div>}
                </div>
                <span className="text-lmd ">{item.bank_short_name} - {item?.bank_name}</span>
            </div>
        </div>
        <div className="flex flex-row items-center w-1/5">
            <span className="text-lmd">{item.account_name}</span>
        </div>
        <div className="flex flex-row items-center w-1/5">
            <span className="text-lmd">{dataType.find(x => x.value === item.account_type)?.label}</span>
        </div>
        <div className="flex flex-row items-center w-10 justify-end">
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
                <button className="">
                    <Icon path={mdiDotsVertical} size={"16px"} />
                </button>
            </Dropdown>
        </div>
    </div>
}