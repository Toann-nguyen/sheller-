import { Dropdown, MenuProps, Modal } from 'antd';
import { GroupCodeKey, PermissionShortKey, checkPermission } from 'core-common';
import { ExportWarehouseModel, INVENTORY_EXPORT_STATUS, REASON_EXPORT_TYPE } from 'core-model';
import { useManagementExportWarehousesContext } from 'core-modules';
import { WarehouseAPI } from 'core-server';
import moment from 'moment';
import { useContext, useRef } from 'react';
import { useTranslation } from 'react-i18next';
import { hideLoading, showLoading } from 'web-common';
import { IconBase, Toast } from 'web-components';
const { confirm } = Modal;
interface IProps {
    item: ExportWarehouseModel;
    context?: any;
    type: REASON_EXPORT_TYPE[]
}
export const ItemExportWarehouse = ({ item, context, type }: IProps) => {
    const divRef = useRef<HTMLDivElement>(null);
    const { data } = useContext<any>(context);
    const { setItemUpdate, setCreateOrUpdate } = useManagementExportWarehousesContext();
    const [t, i18n, ready] = useTranslation('warehouse');
    const [tList] = useTranslation('warehouse', { keyPrefix: 'export_list' });

    const menus: MenuProps['items'] = [
        {
            icon: <IconBase icon='printer-outline' size={"16px"} />,
            key: 'export',
            label: t('print_import')
        },
        {
            icon: <IconBase icon='storehouse-outline' size={"16px"} />,
            key: 'import',
            label: t('import')
        },
        {
            icon: <IconBase icon='edit-outline' size={"16px"} />,
            key: 'edit',
            label: t('edit_import')
        },
        {
            icon: <IconBase icon='delete-outline' size={"16px"} />,
            key: 'cancel',
            label: t('cancel')
        }
    ];

    const handleUpdateBill = (item) => {
        data!.id = item.id;
        setItemUpdate(item)
        setCreateOrUpdate(true);
    }

    const onSelectType = (key, item) => {
        if (key == 'edit') {
            if (checkPermission(GroupCodeKey.export_list)?.find(x => x === PermissionShortKey.update)) {
                handleUpdateBill(item)
            }
        }
        if (key == 'cancel') {
            if (checkPermission(GroupCodeKey.export_list)?.find(x => x === PermissionShortKey.update)) {
                onAskCancelBill();
            }
        }
        if (key == 'import') {
            window.alert('Chức năng đang phát triển');
        }
        if (key == 'export') {
            window.alert('Chức năng đang phát triển');
        }
    };

    const handleCancelBill = async () => {
        try {
            showLoading()
            let resApi = await WarehouseAPI.rejectInventoryExportBill(item.id);
            if (resApi.Status) {
                Toast(resApi.Message, 'success');
            } else {
                Toast(resApi.Message, 'error');
            }
            hideLoading()
        } catch (error) {
            console.log(error);
            hideLoading()
        }
    }

    const onAskCancelBill = () => {
        confirm({
            title: t('warning'),
            content: tList('confirm_cancel_export_bill'),
            onOk() {
                handleCancelBill()
            },
            onCancel() {
                console.log('Cancel');
            },
        });
    }

    return (
        <div
            ref={divRef}
            className=' flex flex-row group2 pl-3 w-full hover:bg-gray-50 '
        >
            <div className='w-full relative pr-3 py-2'>
                <div className='w-full flex flex-row flex-none items-center'>
                    <div className='w-full space-x-2 flex items-center cursor-pointer'
                        onClick={() => {
                            if (item.status === INVENTORY_EXPORT_STATUS.STATUS_FINISHED) {
                                return window.open("/warehouses/export/" + item.id, '_blank')
                            };
                            return null
                        }}>
                        <span className='text-llg font-medium text-black'>{item?.code}</span>

                        {/* <span className='text-xs text-gray-500'>{t("last_updated")}: {moment(item.last_updated).format('DD/MM/YYYY')}</span> */}
                    </div>
                    <div className='w-1/4'>
                        <div className='w-full flex justify-end'>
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
                                <button className=''>
                                    <IconBase icon='more-2' size={'12px'} />
                                </button>
                            </Dropdown>
                        </div>
                    </div>
                </div>
                <div className='flex flex-row'>
                    <div className='space-y-1 w-1/5'>
                        <div className='text-gray-700 flex flex-row items-center space-x-1'>
                            <IconBase icon='profile-outline' size={16} color={"currentColor"} />
                            <span>{t("created_by")}: {item?.export_by?.fullname}</span>
                        </div>
                        <div className='text-gray-500 flex flex-row items-center space-x-1'>
                            <IconBase icon='clock-outline' size={16} color={"currentColor"} />
                            <span>{t("order_created_at")}: {moment(item.created_at).format('DD/MM/YYYY')}</span>
                        </div>
                    </div>
                    <div className='space-y-1 w-1/5'>
                        <div className='text-gray-700 flex flex-row items-center space-x-1'>
                            <IconBase icon='profile-outline' size={16} color={"currentColor"} />
                            <span>{t("person_export")}: {item?.export_by?.fullname}</span>
                        </div>
                        <div className='text-gray-500 flex flex-row items-center space-x-1'>
                            <IconBase icon='clock-outline' size={16} color={"currentColor"} />
                            <span>{t("export_deadline")}: {item.export_at ? moment(item.export_at).format('DD/MM/YYYY') : ""}</span>
                        </div>
                    </div>
                    <div className='w-1/5 justify-center flex'>
                        {/* {type.includes(REASON_EXPORT_TYPE.ALL) && */}
                        <>
                            {[REASON_EXPORT_TYPE.REASON_TYPE_STOCK_TRANSFER].includes(item.reason_type!) &&
                                <span className='font-medium'>{tList("transition")}</span>
                            }
                            {[REASON_EXPORT_TYPE.REASON_TYPE_CUSTOMER, REASON_EXPORT_TYPE.REASON_TYPE_SHIP_VENDOR].includes(item.reason_type!) &&
                                <span className='font-medium'>{tList("export_customer")}</span>
                            }
                            {[REASON_EXPORT_TYPE.REASON_TYPE_PACKING].includes(item.reason_type!) &&
                                <span className='font-medium'>{tList("packing")}</span>
                            }
                            {[REASON_EXPORT_TYPE.REASON_TYPE_ERROR_PROCESSING].includes(item.reason_type!) &&
                                <span className='font-medium'>{tList("fix_error_other")}</span>
                            }
                            {[REASON_EXPORT_TYPE.REASON_TYPE_OTHER].includes(item.reason_type!) &&
                                <span className='font-medium'>{tList("export_customer")}</span>
                            }
                        </>
                        {/* } */}
                    </div>
                    <div className='w-1/5' />
                    {/* {checkPermission(GroupCodeKey.export_list)?.find(x => x === PermissionShortKey.update) &&
                        <div className='w-1/5 flex flex-col items-center space-y-1 invisible group2-hover:visible'>

                            <ButtonBase
                                className=''
                                size='small'
                                onClick={() => { handleUpdateBill(item) }}
                                type='button'
                                iconLeft='reload1-outline'
                                template='ActionBlueOutline'
                                label={t("update") || ""}
                            />
                            <span className="text-lxs text-gray-500 ">{t("last_updated")}: {moment(item.created_at).format("dd/mm/yy")}</span>
                        </div>
                    } */}
                    <div className='w-1/5 font-medium flex justify-center'>
                        {item.status === INVENTORY_EXPORT_STATUS.STATUS_NEW &&
                            <span className='text-green-400'>{tList("bill_new")}</span>
                        }
                        {item.status === INVENTORY_EXPORT_STATUS.STATUS_IN_PROGRESS &&
                            <span className='text-orange-400'>{tList("bill_inprogress")}</span>
                        }
                        {item.status === INVENTORY_EXPORT_STATUS.STATUS_FINISHED &&
                            <span className='text-blue-600'>{tList("bill_complete")}</span>
                        }
                        {item.status === INVENTORY_EXPORT_STATUS.STATUS_CANCELED &&
                            <span className='text-red-400'>{tList("bill_cancel")}</span>
                        }
                        {item.status === INVENTORY_EXPORT_STATUS.STATUS_DRAFT &&
                            <span className='text-gray-700'>{tList("darft")}</span>
                        }
                    </div>

                </div>
            </div>
        </div>
    );
};
