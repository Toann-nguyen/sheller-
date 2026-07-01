import { INVENTORY_EXPORT_STATUS, REFERENCE_SUBTAB, REFERENCE_TYPE, TransferModel } from 'core-model';
import { useCreateExportWarehousesContext } from 'core-modules';
import { IQuantityExportCompound, PackageExport, WarehouseTransferModelExtend } from 'core-server';
import { runInAction } from 'mobx';
import { observer } from 'mobx-react';
import { useEffect, useState } from 'react';
import { useTranslation } from 'react-i18next';
import { SelectWarehouseV2Container } from 'src/based/containers/select-warehouse-2';
import { Colors } from 'web-assets';
import { CheckBox, IconBase } from 'web-components';
import { SelectCreatorOrderWarehouseContainer } from 'web-container';
import { SelectBillTransitionWarehouseContainer } from '../selection/select-bill-transition-warehouse';

interface Iprops {
    checkValidateCallBack?: (calback: () => Promise<boolean>) => void;
}

export const TransitionOption = observer((props: Iprops) => {
    const [t, i18n, ready] = useTranslation('warehouse', { keyPrefix: 'create_warehouse' });
    const { data, deleteReference } = useCreateExportWarehousesContext();
    const [activeCheckSelectWarehouse, setActiveSelectWarehouse] = useState(false);

    const onRemoveItem = (item) => {
        data.data_transfer = data.data_transfer.filter(x => item.id != x.id)
    }
    const removeDuplicate = (items) => {
        let findItemOther = data.data_transfer?.find(x => x.type_temp = "other"); // item find point the same address
        if (findItemOther) {
            findItemOther.items?.forEach(el => {
                items.forEach(pack => {
                    if (pack.package_id == el.id) {
                        findItemOther!.items = findItemOther?.items?.filter(x => x.id != pack.package_id)
                    }
                });
            })
        }
        if (findItemOther?.items?.length == 0) {
            data.data_transfer = data.data_transfer?.filter(x => x.type_temp != "other")
        }
    }

    const onSelectItem = (transferBill: TransferModel[]) => {
        transferBill.forEach(item => {
            if (data.data_transfer?.find(x => x.id == item.id)) {
                return
            } else {

                if (data.reference_subtab == REFERENCE_SUBTAB.TRANSFER_REASON_TYPE_PRODUCT) {
                    try {
                        let newDataTransfer = new WarehouseTransferModelExtend()
                        newDataTransfer.id = item.id
                        newDataTransfer.code = item.code
                        newDataTransfer.created_at = item.created_at
                        newDataTransfer.items = item.items?.map(obj => {
                            obj.qty_export = obj?.expected_qty?.map(el => {
                                let newQtyItem = new IQuantityExportCompound()
                                newQtyItem.quantity = el.qty
                                newQtyItem.unit = { id: el.counting_unit_id, name: el.counting_unit_name }
                                return newQtyItem
                            })
                            return obj
                        })
                        data.data_transfer = [...data.data_transfer || [], newDataTransfer]
                    } catch (error) {
                        console.log(error)
                    }
                }
                if (data.reference_subtab == REFERENCE_SUBTAB.TRANSFER_REASON_TYPE_PACKAGE) {
                    removeDuplicate(item.items)
                    let newDataTransfer = new WarehouseTransferModelExtend()
                    newDataTransfer.id = item.id
                    newDataTransfer.code = item.code
                    newDataTransfer.created_at = item.created_at
                    newDataTransfer.items = item.items?.map(obj => {
                        let newPackage = Object.assign(new PackageExport(), obj.package_info)
                        newPackage.id = obj.package_id
                        newPackage.order_info = obj.order_info
                        newPackage.order_id = obj.order_id
                        return newPackage
                    })
                    data.data_transfer = [...data.data_transfer || [], newDataTransfer]
                }
            }
        })
    }

    const handleDeleteBill = (item) => {
        // if (data.step == INVENTORY_EXPORT_STATUS.STATUS_NEW) {
        //     deleteReference(item.id)
        // }
        // if (data.step == INVENTORY_EXPORT_STATUS.STATUS_NEW) {
        //     data.data_transfer = data.data_transfer?.filter(x => x.id != item.id)
        // }
        data.data_transfer = data.data_transfer?.filter(x => x.id != item.id)
    }


    const checkSelectRecieveWarehouse = () => {
        setActiveSelectWarehouse(true)
    }

    const toggleDeleteAllTransferBill = () => {
        data.data_transfer = data?.data_transfer?.filter(transferBill => transferBill.type_temp === 'other')
        checkSelectRecieveWarehouse()
    }

    useEffect(() => {
        if (!data.warehouse_import)
            props.checkValidateCallBack && props.checkValidateCallBack(async () => { return false });
        else
            props.checkValidateCallBack && props.checkValidateCallBack(async () => { return true });
    }, [data.warehouse_import])



    return (
        <div className='bg-gray-50 w-full space-y-1 py-2 flex flex-col px-3'>
            <SelectWarehouseV2Container
                label={t('target_warehouse') || ''}
                placeholder={t('enter_search_warehouse') || ''}
                onSelect={(item) => {
                    runInAction(() => {
                        data.data_transfer = []
                        data.warehouse_import = item;
                        data.user_import = {
                            id: item?.managed_by?.id,
                            // fullname: item?.managed_by?.fullname
                        }
                    })
                }}
                excludeIds={data.warehouse.id}
                value={data.warehouse_import}
                disabled={data?.step !== 1}
                child={
                    <div className='flex flex-row space-x-2'>
                        <span className='flex-none text-right'>{t('user_import')}:</span>
                        <SelectCreatorOrderWarehouseContainer
                            label={t('select_person') || ''}
                            placeholder={t('enter_search_staff') || ''}
                            onSelect={(item) => data.user_import = item}
                            // item={data.user_import}
                            id={data.user_import?.id}
                            disabled={data?.step !== 1}
                            warehouse_id={data.warehouse_import?.id}
                        />
                    </div>
                }
            />

            {data.isCheckValidate && !data.warehouse_import && <span className=' font-normal text-lsm text-red-300'>{t("error_receive_warehouse")}</span>}
            {!data.isCheckValidate && activeCheckSelectWarehouse && !data.warehouse_import && <span className=' font-normal text-lsm text-red-300'>{t("error_receive_warehouse")}</span>}
            <div>
                <span className='font-medium'>{t('reference')}</span>
                <div>
                    <div className='flex flex-row space-x-1 items-center'>
                        <CheckBox label={t("reference_trasition")!}
                            size='xs'
                            disabled={data?.step !== INVENTORY_EXPORT_STATUS.STATUS_NEW}
                            checked={data.reference_type.includes(REFERENCE_TYPE.REFERENCE_TYPE_STOCK_TRANSFER_LIST)}
                            onChange={() => {
                                if (data.reference_type.includes(REFERENCE_TYPE.REFERENCE_TYPE_STOCK_TRANSFER_LIST)) {
                                    data.reference_type = data.reference_type.filter(x => x != REFERENCE_TYPE.REFERENCE_TYPE_STOCK_TRANSFER_LIST)
                                } else {
                                    data.reference_type = [...data.reference_type, REFERENCE_TYPE.REFERENCE_TYPE_STOCK_TRANSFER_LIST]
                                }
                                toggleDeleteAllTransferBill()
                            }
                            }
                        />
                        {data.reference_type.includes(REFERENCE_TYPE.REFERENCE_TYPE_STOCK_TRANSFER_LIST) &&
                            <SelectBillTransitionWarehouseContainer label={t('select_refrence_trasition')!}
                                ids={data.data_transfer?.map(x => x.id!)}
                                onSelect={onSelectItem}
                                onRemove={onRemoveItem}
                                from_warehouse_id={data.warehouse?.id}
                                to_warehouse_id={data.warehouse_import?.id}
                                disabled={data?.step !== INVENTORY_EXPORT_STATUS.STATUS_NEW ? true
                                    : data.warehouse_import == undefined
                                        ? true : false
                                }
                            />
                        }
                    </div>
                    <div className='flex flex-col max-h-[150px] overflow-y-auto'>
                        {data.data_transfer?.filter(x => x.type_temp !== "other").map((item, index) =>
                            <div key={index} className='px-6 flex flex-row items-center space-x-1'>
                                <span className='text-blue-400'>- {item.code}</span>
                                <button onClick={() => handleDeleteBill(item)}>
                                    {data?.step == INVENTORY_EXPORT_STATUS.STATUS_NEW && <IconBase icon='delete-outline' size={16} color={Colors.gray[500]} />}
                                </button>
                            </div>
                        )}
                    </div>
                </div>
                <CheckBox label={t("other")!}
                    size='xs'
                    disabled={data?.step !== INVENTORY_EXPORT_STATUS.STATUS_NEW}
                    checked={data.reference_type.includes(REFERENCE_TYPE.REFERENCE_TYPE_OTHER)}
                    onChange={() => {
                        if (data.reference_type.includes(REFERENCE_TYPE.REFERENCE_TYPE_OTHER))
                            data.reference_type = data.reference_type.filter(x => x != REFERENCE_TYPE.REFERENCE_TYPE_OTHER)
                        else
                            data.reference_type = [...data.reference_type, REFERENCE_TYPE.REFERENCE_TYPE_OTHER]
                    }}
                />
            </div>
        </div>
    )
})

