import { Dropdown, MenuProps } from 'antd';
import { INVENTORY_EXPORT_STATUS } from 'core-model';
import { useManagementExportWarehousesContext } from 'core-modules';
import moment from 'moment';
import { useRef } from 'react';
import { useTranslation } from 'react-i18next';
import { IconBase, ImageView } from 'web-components';
interface IProps {
    item: any;
    context?: any;
}
export const ItemExportBill = ({ item, context }: IProps) => {
    const divRef = useRef<HTMLDivElement>(null);
    const { setItemUpdate, setCreateOrUpdate } = useManagementExportWarehousesContext();
    const [t, i18n, ready] = useTranslation('warehouse');
    const [tList] = useTranslation('warehouse', { keyPrefix: 'export_list' });

    const menus: MenuProps['items'] = [
        {
            icon: <IconBase icon='printer-outline' size={"16px"} />,
            key: 'print',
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
            setItemUpdate(item);
            setCreateOrUpdate(true);
        }
    };
    const handleUpdateBill = (item) => {
        setItemUpdate(item)
        setCreateOrUpdate(true);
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
                            if (item.status === INVENTORY_EXPORT_STATUS.STATUS_FINISHED || item.status === INVENTORY_EXPORT_STATUS.STATUS_IN_PROGRESS) {
                                return window.open("/warehouses/export/" + item.id, '_blank')
                            };
                            return null
                        }}>
                        <span className='text-llg font-medium text-black'>{item?.code}</span>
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
                    <div className='space-y-1 w-1/4'>
                        <div className='text-gray-700 flex flex-row items-center space-x-1'>
                            <IconBase icon='profile-outline' size={16} color={"currentColor"} />
                            <span>{t("created_by")}: {item?.export_by?.fullname}</span>
                        </div>
                        <div className='text-gray-500 flex flex-row items-center space-x-1'>
                            <IconBase icon='clock-outline' size={16} color={"currentColor"} />
                            <span>{t("order_created_at")}: {moment(item.created_at).format('DD/MM/YYYY')}</span>
                        </div>
                    </div>
                    <div className='space-y-1 w-1/4'>
                        <div className='text-gray-700 flex flex-row items-center space-x-1'>
                            <IconBase icon='profile-outline' size={16} color={"currentColor"} />
                            <span>{t("person_export")}: {item?.export_by?.fullname}</span>
                        </div>
                        <div className='text-gray-500 flex flex-row items-center space-x-1'>
                            <IconBase icon='clock-outline' size={16} color={"currentColor"} />
                            <span>{t("export_deadline")}: {moment(item.export_deadline).format('DD/MM/YYYY')}</span>
                        </div>
                    </div>
                    <div className='space-y-1 w-1/4'>
                        <div className='text-gray-700 flex flex-row items-center space-x-1'>
                            <span>{t("DVVC")}</span>
                        </div>
                        <div className='text-gray-500 flex flex-row items-center space-x-1'>
                            {item?.ship_by_vendor_info?.image_ids && item?.ship_by_vendor_info?.image_ids.length > 0 ?
                                <ImageView id={item?.ship_by_vendor_info?.image_ids[0]} className="border border-gray-100 aspect-16/9 w-[63px] h-[21px]" />
                                :
                                <img className="border border-gray-100 aspect-16/9 object-cover w-[63px] h-[21px]"
                                    src="/images/logo.png"
                                />
                            }
                            <span>{item?.ship_by_vendor_info?.name}</span>
                        </div>
                    </div>
                    <div className='w-1/4 font-medium flex justify-center'>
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
