import { Dropdown, MenuProps } from "antd";
import { CURRENCY_MONEY } from "core-assets";
import { currencyFormat } from "core-common";
import { CONTRACTS_STATUS, CONTRACTS_TYPE, ContractsModel } from "core-model";
import { useManagementContractsContext } from "core-modules";
import { ContractAPI } from "core-server";
import { observer } from "mobx-react";
import moment from "moment";
import { useTranslation } from "react-i18next";
import { hideLoading, showLoading } from "web-common";
import { IconBase, Toast } from "web-components";

interface IProps {
    item: ContractsModel
}

export const ItemContractDetail = observer(({ item }: IProps) => {
    const [t, i18n, ready] = useTranslation("contracts")
    const { setItemUpdate, setCreateOrUpdate, onRefresh } = useManagementContractsContext()

    const handleCancelOutRightContract = async (itemValue) => {
        showLoading()
        let res = await ContractAPI.onCancelContract(item.id)
        if (res.Status) {
            Toast(res.Message || "", "success")
            onRefresh()
        } else {
            Toast(res.Message || "", "error")
        }
        hideLoading()
    }

    const handleRejectValidContract = async (itemValue) => {
        showLoading()
        let res = await ContractAPI.onCancelContract(item.id)
        if (res.Status) {
            Toast(res.Message || "", "success")
            onRefresh()
        } else {
            Toast(res.Message || "", "error")
        }
        hideLoading()
    }

    const handleEditContract = (itemValue) => {
        setItemUpdate(item)
        setCreateOrUpdate(true);
    }

    const onSelectType = (key, item) => {
        if (key == 'edit') {
            handleEditContract(item)
        }
        if (key == "reject") {
            handleRejectValidContract(item)
        }
        if (key == "cancel_outright") {
            handleCancelOutRightContract(item)
        }
    };

    const menus: MenuProps['items'] = [
        {
            key: 'quick_view',
            label: t('quick_view'),
            disabled: false
        },
        {
            key: 'edit',
            label: t('edit'),
            disabled: ![CONTRACTS_STATUS.NEW, CONTRACTS_STATUS.TYPING].includes(item.status!)
        },
        {
            key: 'reject',
            label: t('reject'),
            disabled: ![CONTRACTS_STATUS.NEW, CONTRACTS_STATUS.TYPING].includes(item.status!)
        },
        {
            key: 'cancel_outright',
            label: t('cancel'),
            disabled: ![CONTRACTS_STATUS.STILL_VALID].includes(item.status!)
        }
    ];

    const dataFilter = [
        {
            id: CONTRACTS_STATUS.ALL,
            label: t('all')
        },
        {
            id: CONTRACTS_STATUS.NEW,
            label: t('new')
        },
        {
            id: CONTRACTS_STATUS.TYPING,
            label: t('typing')
        },
        {
            id: CONTRACTS_STATUS.STILL_VALID,
            label: t('still_valid')
        },
        {
            id: CONTRACTS_STATUS.EXPIRES,
            label: t('expires')
        },
        {
            id: CONTRACTS_STATUS.CANCEL_OUTRIGHT,
            label: t('cancel')
        },
        {
            id: CONTRACTS_STATUS.CANCELED,
            label: t('reject')
        },
    ];

    const dataContractType = [
        {
            id: CONTRACTS_TYPE.BUY,
            name: t("buy"),
        },
        {
            id: CONTRACTS_TYPE.SELL,
            name: t("sell"),
        },
        {
            id: CONTRACTS_TYPE.RULE,
            name: t("rule"),
        },
        {
            id: CONTRACTS_TYPE.ADDENDUM,
            name: t("appendix"),
        },
    ]


    const renderDropdown = () => {
        return <div className=" flex-col flex w-[180px] p-3 bg-white  drop-shadow-xl">
            <span>{t("date_at")}: {moment(item.created_at).format("DD/MM/YYYY")}</span>
            <span>{t("person_by")}: {item.created_by_name}</span>
        </div>
    }

    return <div className=" hover:shadow-lg w-full p-3 border-b flex-row flex group2">
        <div className="w-2/3 flex flex-col ">
            <div className="">
                {item.contract_customer_serialized_data?.address && <div className=" space-x-1 flex flex-row items-center">
                    <IconBase icon="location-outline" size={16} />
                    <span>{t("address")}:  {item.contract_customer_serialized_data?.address}</span>
                </div>}
                <div className=" flex flex-row w-full ">
                    <div className=" w-1/2 ">
                        <div className=" space-x-1 flex flex-row items-center">
                            <IconBase icon="product-outline" size={16} />
                            <span>{t("effect")}: {t("from")} {moment(item.start_date).format("DD/MM/YYYY")} {t("to")} {moment(item.end_date).format("DD/MM/YYYY")}</span>
                        </div>
                        {item.contract_template && <div className=" space-x-1 flex flex-row items-center">
                            <IconBase icon="contract-outline" size={16} />
                            <span>{item.contract_template.name}</span>
                        </div>}
                        <div className=" space-x-1 flex flex-row items-center">
                            <IconBase icon="pricing-outline" size={16} />
                            <span>{t("value")}: {currencyFormat(item.contract_value)} {CURRENCY_MONEY.VND} </span>
                        </div>
                    </div>
                    {item.contract_customer_serialized_data && <div className=" pt-1.5  w-1/3 space-y-1.5 flex-col flex">
                        <span className=" text-lxs text-gray-500">{t("represented")}:</span>
                        <span className=" font-medium">{item.contract_customer_serialized_data?.object_name}<span className=" font-normal"> {item.contract_customer_serialized_data?.position ? "(" + item.contract_customer_serialized_data?.position + ")" : null} </span></span>
                        <span>{t("phone")}: {item.contract_customer_serialized_data?.phone_number}</span>
                    </div>}
                    {false && <div className=" pt-1.5  w-1/3 space-y-1.5 flex-col flex">
                        <span className=" text-lxs text-gray-500">{t("clue")}:</span>
                        <span className=" font-medium">Trần Văn Nghĩa  <span className=" font-normal"> (TP mua sắm) </span></span>
                        <span>{t("phone")}: 0987654322</span>
                    </div>}
                </div>
            </div>
        </div>
        <div className="w-1/6 flex flex-col justify-start space-y-5">
            {item.status &&
                <div className="flex flex-row">
                    <span className="py-0.5 px-1.5 rounded-full bg-blue-100 text-blue-600">{dataFilter.find(el => el.id == item.status)?.label}</span>
                </div>
            }
        </div>
        <div className="w-1/6 h-full flex flex-col  justify-between ">
            <div className="flex flex-row justify-end space-x-5">
                <span className="text-white bg-blue-600 self-end -skew-x-12 px-3">
                    <span className="skew-y-0">{dataContractType.find(el => el.id == item.contract_type)?.name}</span>
                </span>
            </div>
            <Dropdown dropdownRender={()=>renderDropdown()}
                trigger={["click", "hover"]}
            >
                <button className=" flex flex-row gap-x-1 self-end items-center">
                    <span>{moment(item.created_at).format('DD/MM/YYYY')}</span>
                    <span className=" text-white bg-blue-600  px-1 py-0.5 rounded-full "> {item.created_by_name?.slice(0, 2).toUpperCase() || "NT"}</span>
                </button>
            </Dropdown>

        </div>
    </div>
})