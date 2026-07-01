import { Dropdown, MenuProps } from 'antd';
import classNames from 'classnames';
import { GroupCodeKey, PermissionShortKey, checkPermission } from 'core-common';
import { INVENTORY_IMPORT_STATUS, ImportWarehouseModel, REASON_IMPORT_TYPE } from 'core-model';
import { useManagementImportWarehousesContext } from 'core-modules';
import moment from 'moment';
import { useTranslation } from 'react-i18next';
import { IconBase } from 'web-components';
interface IProps {
    item: ImportWarehouseModel;
}
export const ItemImportAll = ({ item }: IProps) => {
    const [t, i18n, ready] = useTranslation('warehouse');
    const [tList] = useTranslation('warehouse', { keyPrefix: 'import_list' });
    const { setItemUpdate, setCreateOrUpdate } = useManagementImportWarehousesContext()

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
        }
    ];
    const onSelectType = (key, item) => {
        if (key == 'edit') {
            if (checkPermission(GroupCodeKey.inventory_import_list)?.find(x => x === PermissionShortKey.update)) {
                setItemUpdate(item)
                setCreateOrUpdate(true);
            }
        }
        if (key == 'export') {
            window.alert("Chức năng đang phát triển")
        }
        if (key == 'import') {
            window.alert("Chức năng đang phát triển")
        }
    }

    return (
        <div
            className={classNames(' flex flex-row group2 pl-3 w-full hover:bg-gray-50')}
        >
            <div className="w-full relative pr-3 py-2 group">
                <div className="w-full flex flex-row flex-none items-center">
                    <div className="w-3/4">
                        <div className="w-full cursor-pointer" onClick={() => {
                            if (item.status === INVENTORY_IMPORT_STATUS.STATUS_FINISHED) {
                                return window.open('/warehouses/import/' + item.id, '_blank')
                            }
                            return null
                        }}>
                            <span className='text-llg font-medium text-black'>{item?.code}</span>
                        </div>
                    </div>
                    <div className="w-1/4">
                        <div className="w-full flex justify-end">
                            <Dropdown
                                trigger={["click"]}
                                menu={{
                                    items: menus,
                                    selectable: true,
                                    onClick: ({ key }) => {
                                        onSelectType(key, item)
                                    }
                                }}
                            >
                                <button className=''>
                                    <IconBase icon='more-2' size={'20px'} />
                                </button>
                            </Dropdown>

                        </div>
                    </div>
                </div>
                <div className='w-full flex flex-row flex-none'>
                    <div className='w-1/5'>
                        <div className="flex flex-row">
                            <div>
                                <div className="w-full flex flex-row items-center space-x-[6px]">
                                    <IconBase icon='profile-outline' size={'16px'} />
                                    <span className='font-normal text-md'>
                                        {t('person_create')}: {item?.created_by?.fullname}
                                    </span>
                                </div>
                                <div className="w-full flex flex-row items-center space-x-[6px]">
                                    <IconBase icon='clock-outline' size={'16px'} />
                                    <span className='font-normal text-md'>
                                        {t('order_created_at')}: {moment(item.created_at).format('DD/MM/YYYY')}
                                    </span>
                                </div>

                            </div>

                        </div>
                    </div>
                    <div className='w-1/5'>
                        <div className='text-gray-700 flex flex-row items-center space-x-1'>
                            <IconBase icon='profile-outline' size={16} color={"currentColor"} />
                            <span>{t("person_import")}: {item?.deliver_man ? item?.deliver_man?.fullname : tList("not_found")}</span>
                        </div>
                        <div className='text-gray-500 flex flex-row items-center space-x-1'>
                            <IconBase icon='clock-outline' size={16} color={"currentColor"} />
                            <span>{t("import_deadline")}: {item.import_at ? moment(item.import_at, "YYYY-MM-DD HH:mm:ss").format('DD/MM/YYYY') : tList("not_found")}</span>
                        </div>
                    </div>
                    <div className='w-1/5 flex justify-center'>
                        <>
                            {[REASON_IMPORT_TYPE.REASON_TYPE_DEFAULT].includes(item.reason_type) &&
                                <span className='font-medium'>{tList("plan")}</span>
                            }
                            {[REASON_IMPORT_TYPE.REASON_TYPE_TRANSFER_PRODUCT].includes(item.reason_type) &&
                                <span className='font-medium'>{tList("transition")}</span>
                            }
                            {[REASON_IMPORT_TYPE.REASON_TYPE_RETURN_PRODUCT].includes(item.reason_type) &&
                                <span className='font-medium'>{tList("import_rollback")}</span>
                            }
                            {[REASON_IMPORT_TYPE.REASON_TYPE_PACKING].includes(item.reason_type) &&
                                <span className='font-medium'>{tList("import_pack")}</span>
                            }
                            {[REASON_IMPORT_TYPE.REASON_TYPE_OTHER].includes(item.reason_type) &&
                                <span className='font-medium'>{tList("other")}</span>
                            }
                        </>
                    </div>
                    <div className='w-1/5 flex flex-col items-center space-y-1'>
                        {/* <ButtonBase
                            className=''
                            size='small'
                            onClick={() => { handleUpdateBill(item) }}
                            type='button'
                            iconLeft='reload1-outline'
                            template='ActionBlueOutline'
                            label={t("update") || ""}
                        /> */}
                        <span className="text-lxs text-gray-500 ">{t("last_updated")}: {moment(item.lastest_update_at).format("DD/MM/YYYY")}</span>
                    </div>
                    <div className='w-1/5 font-medium flex justify-center'>
                        {item.status === INVENTORY_IMPORT_STATUS.STATUS_NEW &&
                            <span className='text-green-400'>{tList("bill_new")}</span>
                        }
                        {item.status === INVENTORY_IMPORT_STATUS.STATUS_IN_PROGRESS &&
                            <span className='text-orange-400'>{tList("bill_inprogress")}</span>
                        }
                        {item.status === INVENTORY_IMPORT_STATUS.STATUS_FINISHED &&
                            <span className='text-blue-600'>{tList("bill_complete")}</span>
                        }
                        {item.status === INVENTORY_IMPORT_STATUS.STATUS_CANCELED &&
                            <span className='text-red-400'>{tList("bill_cancel")}</span>
                        }
                        {item.status === INVENTORY_IMPORT_STATUS.STATUS_DRAFT &&
                            <span className='text-gray-700'>{tList("darft")}</span>
                        }
                    </div>
                </div>
            </div>
        </div>
    );
};
