import { Modal } from "antd";
import classNames from "classnames";
import { GroupCodeKey, PermissionShortKey, checkPermission } from "core-common";
import { APPROVE_PACKING_REQ_WAREHOUSE_STATUS, APPROVE_REQ_TRANSFER_WAREHOUSE_STATUS, ApproveReqTransferWarehouseModel } from "core-model";
import { ApproveReqTransferWarehouseContextType, WarehouseApproveReqTransferUseCase } from "core-modules";
import moment from "moment";
import { useContext, useState } from "react";
import { useTranslation } from "react-i18next";
import { ButtonAdd, CheckBox, IconBase, Toast } from "web-components";
import { ModalRefuse } from "../../containers/approve-req-transfer-warehouse/modal-refuse/modal-refuse";
import '../../containers/approve-req-transfer-warehouse/modal-refuse/modal-refuse.css';
interface IProps {
    item: ApproveReqTransferWarehouseModel;
    context?: any;
}

export const ItemApproveReqTransferWarehouse = ({ item, context }: IProps) => {
    const { dataSelect, setDataSelect, onRefresh } = useContext(context) as ApproveReqTransferWarehouseContextType
    const [t] = useTranslation('approve-request-transfer');
    const [closeModalRefuse, onCloseModalRefuse] = useState<boolean>(false);

    const handleChange = (item) => {
        if (dataSelect.find((x) => x === item)) {
            setDataSelect(dataSelect.filter((x) => x.id !== item.id));
        } else setDataSelect([...dataSelect, item]);
    }
    const handleSaveApprove = async () => {
        let params = {
            stock_transfer_ids: [item?.id!],
            status: APPROVE_REQ_TRANSFER_WAREHOUSE_STATUS.STATUS_ACCEPTED
        }
        let p = new WarehouseApproveReqTransferUseCase();
        await p.postApproveReqTransfer(params)
        if (p) {
            onRefresh()
            Toast(t("approve_success"), 'success')
        } else {
            Toast(t("approve_error"), 'error')
        }
    }
    const handleSaveExchange = async () => {
        let params = {
            stock_transfer_ids: [item?.id!],
            status: APPROVE_REQ_TRANSFER_WAREHOUSE_STATUS.STATUS_DISCUSSING
        }

        let p = new WarehouseApproveReqTransferUseCase();
        await p.postApproveReqTransfer(params)
        if (p) {
            onRefresh()
            Toast(t("exchange_success"), 'success')
        } else {
            Toast(t("exchange_error"), 'error')
        }
    }

    return <>
        <div className={classNames('flex flex-row group px-3 py-2 group2 w-full relative hover:shadow-[0_1px_4px_rgba(0,0,0,0.3)] cursor-pointer transition-shadow z-0 hover:z-0', { 'bg-blue-50': !!dataSelect.find((x) => x.id === item.id)! })}>
            <CheckBox className="pr-2.5 pb-12"
                onChange={(value, e) => {
                    e.stopPropagation();
                    handleChange(item)
                }}
                checked={!!dataSelect.find((x) => x === item)!} />
            <div className='flex w-1/2 flex-col'>
                <div className="flex font-medium text-llg space-x-1 cursor-pointer"
                    onClick={() => window.open('/warehouses/approve_request_transfer/' + item.id, '_blank')}>
                    <span className=' text-black'>  {item.code} </span>
                    {item.reason_type == 1 && <span className="text-blue-600">({t("product")})</span>}
                </div>
                <div className="flex flex-row flex-none w-full">
                    <div className='flex flex-col w-1/3 space-y-1'>
                        <div className='w-full flex flex-row items-center space-x-[6px]'>
                            <IconBase icon='profile-outline' size={'16px'} />
                            <span className='font-normal text-md'>
                                {t('person_at')}: {item.created_by!.fullname}
                            </span>
                        </div>
                        <div className='w-full flex flex-row items-center space-x-[6px] text-gray-500'>
                            <IconBase icon='clock-outline' size={'16px'} />
                            <span className='font-normal text-md'>
                                {t('date_create')}: {moment(item.created_at).format('DD/MM/YYYY')}
                            </span>
                        </div>
                        <div className='w-full flex flex-row items-center space-x-[6px] text-gray-500'>
                            <IconBase icon='clock-outline' size={'16px'} />
                            <span className='font-normal text-md'>
                                {t('transfer_term')}: {moment(item.due_date).format('DD/MM/YYYY')}
                            </span>
                        </div>
                    </div>
                    <div className="flex flex-col w-1/2 space-y-1">
                        <div className='w-full flex flex-col items-center space-x-[6px]'>
                            <span className='font-normal text-md text-gray-500'>
                                {t("receiving_warehouse")}
                            </span>
                            <span className='text-md font-medium'>
                                {item.to_warehouse?.name}
                            </span>
                        </div>
                    </div>
                </div>
            </div>
            <div className="flex justify-end w-1/2 items-center text-center">
                <div className="w-1/3 flex justify-center">
                    {checkPermission(GroupCodeKey.stock_transfer_lists)?.find(x => x === PermissionShortKey.approve) &&
                        <>
                            {item.status == 1 && <button className="flex flex-row space-x-2 items-center px-3 py-2
                group2-hover:visible group2-focus-within:visible invisible"
                            >
                                <ButtonAdd
                                    menus={[
                                        {
                                            key: APPROVE_PACKING_REQ_WAREHOUSE_STATUS.STATUS_DISCUSSING,
                                            label: t("exchanged"),
                                            onClick: () => {
                                                handleSaveExchange()
                                            }

                                        },
                                        {
                                            key: APPROVE_PACKING_REQ_WAREHOUSE_STATUS.STATUS_REFUSE,
                                            label: t("refuse"),
                                            onClick: (e) => {
                                                onCloseModalRefuse(true)
                                            }
                                        },
                                    ]}
                                    onClick={() => { handleSaveApprove() }}
                                    iconLeft={"done-outline"}
                                    label={t('approve')!} template="ActionBlueOutline" />
                            </button>}
                        </>
                    }
                    {checkPermission(GroupCodeKey.stock_transfer_lists)?.find(x => x === PermissionShortKey.approve) &&
                        <>
                            {item.status == 3 && <button className="flex flex-row space-x-2 items-center px-3 py-2
                group2-hover:visible group2-focus-within:visible invisible"
                            >
                                <ButtonAdd
                                    menus={[

                                        {
                                            key: APPROVE_PACKING_REQ_WAREHOUSE_STATUS.STATUS_REFUSE,
                                            label: t("refuse"),
                                            onClick: (e) => {
                                                onCloseModalRefuse(true)
                                            }
                                        },
                                    ]}
                                    onClick={() => { handleSaveApprove() }}
                                    iconLeft={"done-outline"}
                                    label={t('approve')!} template="ActionBlueOutline" />
                            </button>}
                        </>
                    }
                </div>
                <div className="w-1/3 text-end font-medium px-10">
                    <span className='text-lmd font-medium'>{item.status_title}</span>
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
