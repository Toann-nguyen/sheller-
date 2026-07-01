import { Modal } from "antd";
import classNames from "classnames";
import { GroupCodeKey, PermissionShortKey, checkPermission } from "core-common";
import { APPROVE_PACKING_REQ_WAREHOUSE_STATUS, ApprovePackingReqWarehouseModel } from "core-model";
import { ApprovePackingReqWarehouseContextType, WarehouseApprovePackReqUseCase } from "core-modules";
import moment from "moment";
import { useContext, useState } from "react";
import { useTranslation } from "react-i18next";
import { ButtonAdd, CheckBox, IconBase, Toast } from "web-components";
import { ModalRefuse } from "../../containers/approve-packing-req-warehouse/modal-refuse/modal-refuse";
interface IProps {
    item: ApprovePackingReqWarehouseModel;
    context?: any;
}

export const ItemApprovePackingReqWarehouse = ({ item, context }: IProps) => {
    const { dataSelect, setDataSelect, onRefresh } = useContext(context) as ApprovePackingReqWarehouseContextType
    const [t] = useTranslation('packing_requirements');
    const [tApprove] = useTranslation('approve-packing-req');
    const [closeModalRefuse, onCloseModalRefuse] = useState<boolean>(false);
    const handleChange = (item) => {
        if (dataSelect.find((x) => x === item)) {
            setDataSelect(dataSelect.filter((x) => x.id !== item.id));
        } else setDataSelect([...dataSelect, item]);
    }
    const handleSaveApprove = async () => {
        let params = {
            request_packing_ids: [item?.id!],
            status: APPROVE_PACKING_REQ_WAREHOUSE_STATUS.STATUS_ACCEPTED
        }

        let p = new WarehouseApprovePackReqUseCase();
        await p.postDataApprovePackReq(params)
        if (p) {
            onRefresh()
            Toast(tApprove("approve_success"), 'success')
        } else {
            Toast(tApprove("approve_error"), 'error')
        }
    }
    const handleSaveExchange = async () => {
        let params = {
            request_packing_ids: [item?.id!],
            status: APPROVE_PACKING_REQ_WAREHOUSE_STATUS.STATUS_DISCUSSING
        }

        let p = new WarehouseApprovePackReqUseCase();
        await p.postDataApprovePackReq(params)
        if (p) {
            onRefresh()
            Toast(tApprove("exchange_success"), 'success')
        } else {
            Toast(tApprove("exchange_error"), 'error')
        }
    }
    return <>
        <div className={classNames('flex flex-row group px-3 py-2 group2 w-full relative hover:shadow-lg cursor-pointer transition-shadow z-0 hover:z-0', { 'bg-blue-50': !!dataSelect.find((x) => x.id === item.id)! })}>
            <CheckBox className="pr-2 pb-6"
                onChange={(value, e) => {
                    e.stopPropagation();
                    handleChange(item)
                }}
                checked={!!dataSelect.find((x) => x === item)!} />
            <div className='flex w-1/2 flex-col flex-none'>
                <div className="flex font-medium text-llg space-x-1" onClick={() => {
                    if (item.status !== APPROVE_PACKING_REQ_WAREHOUSE_STATUS.STATUS_DRAFT) {
                        return window.open("/warehouses/approve_packing_request/" + item.id, '_blank')
                    }
                    return null
                }}>
                    <span className=' text-black'>  {item.code} </span>{item.reason_type == "1" && <span className="text-blue-600">({t("new_product")})</span>}
                </div>

                <div className="flex flex-row flex-none w-full">
                    <div className='flex flex-col w-1/2 space-y-1'>
                        <div className='w-full flex flex-row items-center space-x-[6px]'>
                            <IconBase icon='profile-outline' size={'16px'} />
                            <span className='font-normal text-md'>
                                {t('person_create')}: {item.created_by.fullname}
                            </span>
                        </div>
                        <div className='w-full flex flex-row items-center space-x-[6px] text-gray-500'>
                            <IconBase icon='clock-outline' size={'16px'} />
                            <span className='font-normal text-md'>
                                {t('created_at')}: {moment(item.created_at).format('DD/MM/YYYY')}
                            </span>
                        </div>
                    </div>
                    <div className="flex flex-col w-1/2 space-y-1">
                        <div className='w-full flex flex-row items-center space-x-[6px]'>
                            <IconBase icon='profile-outline' size={'16px'} />
                            <span className='font-normal text-md'>
                                {t("person_requied")} : {item.request_by?.fullname}
                            </span>
                        </div>
                        <div className='w-full flex flex-row items-center space-x-[6px] text-gray-500'>
                            <IconBase icon='clock-outline' size={'16px'} />
                            <span className='font-normal text-md'>
                                {t('packing_at')}: {moment(item.packing_due_date).format('DD/MM/YYYY')}
                            </span>
                        </div>
                    </div>
                </div>
            </div>
            <div className="flex justify-end w-1/2 items-center text-center">
                <span className="w-1/3 ">
                    {item.reason_type == "2" ? <span>{t("combo")}</span> : <span>{item.warehouse?.name} </span>}
                </span>
                <div className="w-1/3 flex justify-center">
                    {checkPermission(GroupCodeKey.request_packing_lists)?.find(x => x === PermissionShortKey.approve) &&
                        <>
                            {item.status == 1 && (<button className="flex flex-row space-x-2 items-center px-3 py-2 group2-hover:visible group2-focus-within:visible invisible">
                                <ButtonAdd
                                    menus={[
                                        {
                                            key: APPROVE_PACKING_REQ_WAREHOUSE_STATUS.STATUS_DISCUSSING,
                                            label: tApprove("exchange"),
                                            onClick: () => {
                                                handleSaveExchange();
                                            },
                                        },
                                        {
                                            key: APPROVE_PACKING_REQ_WAREHOUSE_STATUS.STATUS_REFUSE,
                                            label: tApprove("refuse"),
                                            onClick: (e) => {
                                                onCloseModalRefuse(true);
                                            },
                                        },
                                    ]}
                                    onClick={() => {
                                        handleSaveApprove();
                                    }}
                                    iconLeft={"done-outline"}
                                    label={tApprove("approve")!}
                                    template="ActionBlueOutline"
                                />
                            </button>)}
                        </>
                    }
                    {checkPermission(GroupCodeKey.request_packing_lists)?.find(x => x === PermissionShortKey.approve) &&
                        <>
                            {item.status == 3 && (<button className="flex flex-row space-x-2 items-center px-3 py-2 group2-hover:visible group2-focus-within:visible invisible">
                                <ButtonAdd
                                    menus={[
                                        {
                                            key: APPROVE_PACKING_REQ_WAREHOUSE_STATUS.STATUS_REFUSE,
                                            label: tApprove("refuse"),
                                            onClick: (e) => {
                                                onCloseModalRefuse(true);
                                            },
                                        },
                                    ]}
                                    onClick={() => {
                                        handleSaveApprove();
                                    }}
                                    iconLeft={"done-outline"}
                                    label={tApprove("approve")!}
                                    template="ActionBlueOutline"
                                />
                            </button>)}
                        </>
                    }
                    {/* {checkPermission(GroupCodeKey.request_packing_lists)?.find(x => x === PermissionShortKey.approve) &&
                        <>
                            {item.status == 5 && (<button className="flex flex-row space-x-2 items-center px-3 py-2 group2-hover:visible group2-focus-within:visible invisible">
                                <ButtonAdd
                                    menus={[
                                        {
                                            key: APPROVE_PACKING_REQ_WAREHOUSE_STATUS.STATUS_DISCUSSING,
                                            label: tApprove("exchange"),
                                            onClick: () => {
                                                handleSaveExchange();
                                            },
                                        }
                                    ]}
                                    onClick={() => {
                                        handleSaveApprove();
                                    }}
                                    iconLeft={"done-outline"}
                                    label={tApprove("approve")!}
                                    template="ActionBlueOutline"
                                />
                            </button>)}
                        </>
                    } */}
                </div>
                <div className="w-1/3 text-end font-medium px-10">
                    {item.status == APPROVE_PACKING_REQ_WAREHOUSE_STATUS.STATUS_WAIT_ACCEPTANCE && <span className="w-1/3 text-orange-400 text-center font-medium">{t("wait_approve")}</span>}
                    {item.status == APPROVE_PACKING_REQ_WAREHOUSE_STATUS.STATUS_ACCEPTED && <span className="w-1/3 text-center text-green-500 font-medium">{t("approved")}</span>}
                    {item.status == APPROVE_PACKING_REQ_WAREHOUSE_STATUS.STATUS_DISCUSSING && <span className="w-1/3 text-orange-400 text-center font-medium">{t("exchange")}</span>}
                    {item.status == APPROVE_PACKING_REQ_WAREHOUSE_STATUS.STATUS_CANCELED && <span className="w-1/3 text-orange-400 text-center font-medium">{t("cancel")}</span>}
                    {item.status == APPROVE_PACKING_REQ_WAREHOUSE_STATUS.STATUS_REFUSE && <span className="w-1/3 text-red-400 text-center font-medium">{t("refuse")}</span>}
                    {item.status == APPROVE_PACKING_REQ_WAREHOUSE_STATUS.STATUS_DRAFT && <span className="w-1/3 text-gray-900 text-center font-medium">{t("draft")}</span>}
                </div>

            </div>
        </div>
        <Modal
            closable={false}
            open={closeModalRefuse}
            footer={null}
            onCancel={() => {
                onCloseModalRefuse(false);
            }}
            className='ant-refuse'
        >
            <ModalRefuse item={item} onCloseModal={(value) => onCloseModalRefuse(value)} />
        </Modal>
    </>
}
