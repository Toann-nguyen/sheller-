import { Dropdown, MenuProps, Modal } from "antd";
import { CURRENCY_MONEY } from "core-assets";
import { currencyFormat } from "core-common";
import { CONTRACT_OBJECT_TYPE, CONTRACTS_STATUS, CONTRACTS_TYPE, ContractsModel } from "core-model";
import { useCreateContractHook, useManagementContractsContext } from "core-modules";
import { ContractAPI, CreateContractsModel } from "core-server";
import { observer } from "mobx-react";
import moment from "moment";
import { useState } from "react";
import { useTranslation } from "react-i18next";
import { getTheFirstLetter, hideLoading, showLoading } from "web-common";
import { IconBase, Toast } from "web-components";
import { ModalPreviewContract } from "../../containers/contracts/create/modal-preview-contract/modal-preview-contract";
const { confirm } = Modal

interface IProps {
    item: ContractsModel
}

export const ItemContract = observer(({ item }: IProps) => {
    const [t, i18n, ready] = useTranslation("contracts")
    const [data, _] = useState(new CreateContractsModel())
    const { setItemUpdate, setCreateOrUpdate, onRefresh } = useManagementContractsContext()
    const { inintData } = useCreateContractHook(data)
    const [opentPreview, setOpentPreview] = useState(false)


    const handleCancelOutRightContract = async () => {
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

    const openModalCancelRightContract = () => {
        confirm({
            title: t('warning'),
            content: t('confirm_cancel_contract_rightnow'),
            okText: t('confirm'),
            onOk() {
                handleCancelOutRightContract()
            },
            onCancel() {
                console.log('Cancel');
            },
        })
    }

    const openModalCancelContract = () => {
        confirm({
            title: t('warning'),
            content: t('confirm_cancel_contract'),
            okText: t('confirm'),
            onOk() {
                handleRejectValidContract()
            },
            onCancel() {
                console.log('Cancel');
            },
        })
    }


    const handleRejectValidContract = async () => {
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

    const handleQuickVieContract = async (itemValue) => {
        try {
            showLoading()
            let res = await inintData(itemValue.id)
            if (res.status) {
                setOpentPreview(true)
            }
            hideLoading()
        } catch (error) {

        }
    }

    const handleEditContract = (itemValue) => {
        setItemUpdate(item)
        setCreateOrUpdate(true);
    }

    const onSelectType = (key, item) => {
        if (key == "quick_view") {
            if (!item?.contract_template?.id) {
                return Toast(t("emty_comtract_template"), "error")
            }
            handleQuickVieContract(item)
        }
        if (key == 'edit') {
            handleEditContract(item)
        }
        if (key == "reject") {
            openModalCancelContract()
        }
        if (key == "cancel_outright") {
            openModalCancelRightContract()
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

    const handleChangeDirection = () => {
        if (item.status == CONTRACTS_STATUS.TYPING) {
            handleEditContract(item)
        }
        if (item.status != CONTRACTS_STATUS.TYPING) {
            window.open("/sale/contracts/" + item.id, '_blank')
        }
    }


    const renderDropdown = () => {
        return <div className=" flex-col flex w-[180px] p-3 bg-white  drop-shadow-xl">
            <span>{t("date_at")}: {moment(item.created_at).format("DD/MM/YYYY")}</span>
            <span>{t("person_by")}: {item.created_by_name}</span>
        </div>
    }

    return <div className=" hover:shadow-lg w-full p-3 border-b flex-row flex group2">
        <div className="w-2/3 flex flex-col ">
            <div>
                <button
                    onClick={() => handleChangeDirection()}
                    className=" text-llg font-medium text-start">
                    #{item.contract_number} {item.contract_customer_serialized_data?.object_name ? "-" : ""} {item.contract_customer_serialized_data?.object_name} {item.contract_customer_serialized_data?.MST ? "(MST" + " " + item.contract_customer_serialized_data?.MST + ")" : ""}
                </button>
            </div>
            <div className=" pt-2 ">
                {item.contract_customer_serialized_data?.address && <div className=" space-x-1 flex flex-row items-center">
                    <IconBase icon="location-outline" size={16} />
                    <span>{t("address")}:  {item.contract_customer_serialized_data?.address}</span>
                </div>}
                <div className=" flex flex-row w-full ">
                    <div className=" w-1/2 ">
                        {item.start_date && <div className=" space-x-1 flex flex-row items-center">
                            <IconBase icon="product-outline" size={16} />
                            <span>{t("effect")}: {t("from")} {moment(item.start_date).format("DD/MM/YYYY")} {t("to")} {moment(item.end_date).format("DD/MM/YYYY")}</span>
                        </div>}
                        {item.contract_template?.id && <div className=" space-x-1 flex flex-row items-center">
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
                        {item.object_type == CONTRACT_OBJECT_TYPE.PERSONAL ?
                            <span className=" font-medium">{item.contract_customer_serialized_data?.object_name}<span className=" font-normal"> {item.contract_customer_serialized_data?.position ? "(" + item.contract_customer_serialized_data?.position + ")" : null} </span></span>
                            :
                            <span className=" font-medium">{item.contract_customer_serialized_data?.legal_representative || t("emty_representation")}<span className=" font-normal"> {item.contract_customer_serialized_data?.position ? "(" + item.contract_customer_serialized_data?.position + ")" : null} </span></span>
                        }
                        {item.contract_customer_serialized_data?.phone_number && <span>{t("phone")}: {item.contract_customer_serialized_data?.phone_number}</span>}
                    </div>}
                    {item?.contract_customer_serialized_data?.clue && <div className=" pt-1.5  w-1/3 space-y-1.5 flex-col flex">
                        <span className=" text-lxs text-gray-500">{t("clue")}:</span>
                        <span className=" font-medium">{item?.contract_customer_serialized_data?.clue?.fullName}  <span className=" font-normal">  {item.contract_customer_serialized_data?.clue.position ? "(" + item.contract_customer_serialized_data?.clue.position + ")" : null} </span></span>
                        <span>{t("phone")}: {item?.contract_customer_serialized_data?.clue?.phone_number}</span>
                    </div>}
                </div>
            </div>
        </div>
        <div className="w-1/6 flex flex-col justify-start items-center space-y-5">
            {item.status &&
                <div className="flex flex-row">
                    <span className="py-0.5 px-1.5 rounded-full bg-blue-100 text-blue-600">{dataFilter.find(el => el.id == item.status)?.label}</span>
                </div>
            }
        </div>
        <div className="w-1/6 h-full flex flex-col  justify-between ">
            <div className="flex flex-row justify-end space-x-5">
                <span className="text-blue-300 bg-blue-50 font-medium self-end -skew-x-12 px-3">
                    <span className="skew-y-0">{dataContractType.find(el => el.id == item.contract_type)?.name}</span>
                </span>
                <Dropdown
                    trigger={['click']}
                    menu={{
                        items: menus,
                        selectable: true,
                        onClick: ({ key }) => {
                            onSelectType(key, item);
                        }
                    }}
                >
                    <button className='hover:bg-gray-100 px-2 rounded-[999px]'>
                        <IconBase icon='more-2' size={'12px'} />
                    </button>
                </Dropdown>
            </div>
            <Dropdown dropdownRender={()=>renderDropdown()}
                trigger={["click", "hover"]}
            >
                <button className=" flex flex-row gap-x-1 self-end items-center">
                    <span>{moment(item.created_at).format('DD/MM/YYYY')}</span>
                    <div className=" text-white bg-blue-600 w-6 h-6 flex items-center justify-center rounded-full "> {getTheFirstLetter(item.created_by_name).toUpperCase() || "NT"}</div>
                </button>
            </Dropdown>

        </div>
        <ModalPreviewContract
            onCloseModal={(value) => setOpentPreview(value)}
            htmlContent={data.contract_template?.template_text || ""}
            openModal={opentPreview}
            dataMaping={data as any}
            viewCase="create_view" />
    </div>
})