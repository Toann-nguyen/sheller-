import { Dropdown } from 'antd';
import classNames from 'classnames';
import { PermissionShareWarehouseModel, WarehouseModel } from 'core-model';
import { useCreateOWarehouse } from 'core-modules';
import { useState } from 'react';
import { useTranslation } from 'react-i18next';
import { IconBase, InputEditing } from 'web-components';
import { SelectEmployeeContainer } from 'web-container';
import { DropdownWarehouse } from '../../components/dropdown-ware-house';
import { ItemPermissionSelect } from '../../components/item-permission-select';

export const ModalAddWarehouseBody = () => {
    const [t, i18n, ready] = useTranslation('contact', { keyPrefix: 'modal_create_warehouse' });
    // const [columDefault, setColum] = useState<'created_at' | 'imported_at' | 'level_transition_date'>('created_at');
    // const [softDefault, setSoft] = useState<'new_old' | 'old_new'>('new_old');
    const [role, setRole] = useState<'view_only' | 'view_edit' | 'manage'>('view_only');
    const [openRole, setOpenRole] = useState<boolean>(false);
    const { name, onChangeName, owarehouse, onChangeOwarehouse, setPermission, permission } = useCreateOWarehouse();
    const [isOpenWarehouse, setOpenWarehouse] = useState<boolean>(false);
    // const items: MenuProps['items'] = [
    //     {
    //         key: 'created_at',
    //         label: t('created_at')
    //     },
    //     {
    //         key: 'imported_at',
    //         label: t('imported_at')
    //     },
    //     {
    //         key: 'level_transition_date',
    //         label: t('level_transition_date')
    //     }
    // ];
    const data2 = [
        {
            key: 'view_only',
            label: t('view_only')
        },
        {
            key: 'view_edit',
            label: t('view_edit')
        },
        {
            key: 'manage',
            label: t('manage')
        }
    ];

    const onChangeParent = (item: WarehouseModel) => {
        onChangeOwarehouse(item);
    };

    const renderRole = (activeId) => {
        return (
            <div className='w-[200px] shadow-lg bg-white'>
                {data2.map((item, index) => (
                    <button
                        key={item.key}
                        onClick={() => {
                            setRole(item.key as any);
                            setOpenRole(false);
                        }}
                        className={classNames('px-3 py-1 hover:bg-gray-100 w-full flex', {
                            'bg-blue-100': activeId === item.key
                        })}
                    >
                        {item?.label}
                    </button>
                ))}
            </div>
        );
    };

    const onSelectEmployee = (item) => {
        let newItem: PermissionShareWarehouseModel = {
            user: item,
            user_role: role
        };
        setPermission([...permission, newItem]);
    };

    const onRemove = (item: PermissionShareWarehouseModel) => {
        setPermission(permission.filter((x) => x.user!.id !== item.user!.id));
    };

    return (
        <div className='flex flex-col justify-between items-center h-[456px]'>
            <div className='flex flex-col h-full w-full'>
                <div className='flex items-center px-4 py-[10px] bg-blue-50 h-9 mb-3'>
                    <span className='font-medium text-black text-lmd'>{t('show_info')}</span>
                </div>
                <div className='flex flex-col px-5 mb-5'>
                    <div className='flex flex-row items-center justify-start mb-4 space-x-2'>
                        <div className='flex-none w-[170px] text-end'>
                            <span className='text-llg text-black font-medium'>{t('name')}:</span>
                        </div>
                        <InputEditing
                            placeholder='Nhập tên'
                            className='w-8/12'
                            autoFocus
                            value={name}
                            onChange={(value) => {
                                if (value) onChangeName && onChangeName(value);
                            }}
                        />
                    </div>
                    {/* <div className='flex flex-row items-center justify-start mb-4 space-x-2'>
                        <div className='flex-none w-[170px] text-end'>
                            <span className='text-lmd text-black'>{t('colum_default')}:</span>
                        </div>
                        <div className='flex w-8/12'>
                            <Dropdown
                                placement='bottomRight'
                                menu={{
                                    items,
                                    selectable: true,
                                    defaultSelectedKeys: [columDefault],
                                    onClick: onSelectColum
                                }}
                            >
                                <div className='space-x-1'>
                                    <span className='text-lmd font-medium'>{t(columDefault)}</span>
                                    <IconBase icon='arrowdown' size={'16px'} />
                                </div>
                            </Dropdown>
                        </div>
                    </div> */}
                    {/* <div className='flex flex-row items-center justify-start space-x-2'>
                        <div className='flex-none w-[170px] text-end'>
                            <span className='text-lmd text-black'>{t('sort_default')}:</span>
                        </div>
                        <div className='flex w-8/12'>
                            <Dropdown
                                menu={{
                                    items: data2,
                                    selectable: true,
                                    defaultSelectedKeys: [softDefault],
                                    onClick: onSelectSoft,
                                }}
                            >
                                <button
                                    onClick={() => { setOpenRole(true) }}
                                    className='space-x-1'>
                                    <span className='text-lmd font-medium'>{t(softDefault)}</span>
                                    <IconBase icon='arrowdown' size={'16px'} />
                                </button>
                            </Dropdown>
                        </div>
                    </div> */}
                </div>
                <div className='flex items-center px-4 bg-blue-50 py-[10px] h-9 mb-3'>
                    <span className='font-medium text-black text-lmd'>{t('warehouse_description')}</span>
                </div>
                <div className='flex flex-row items-center pt-3 pb-5 space-x-1'>
                    <div className='flex-none w-[170px] text-end'>
                        <span className='font-medium text-black text-lmd'>{t('warehouse_description_content')}:</span>
                    </div>
                    <div className='w-full'>
                        <Dropdown
                            trigger={['click']}
                            open={isOpenWarehouse}
                            onOpenChange={(value) => setOpenWarehouse(value)}
                            overlayStyle={{ zIndex: 9999 }}
                            dropdownRender={()=>
                                <DropdownWarehouse
                                    callbackItemSelected={(item) => {
                                        onChangeParent(item);
                                        setOpenWarehouse(false);
                                    }}
                                />
                            }
                        >
                            <button onClick={() => setOpenWarehouse(true)} className='flex flex-none items-center'>
                                <div className='border rounded space-x-2 px-1'>
                                    <IconBase icon='database' size={16} />
                                    <span className='font-normal text-2lmd'>
                                        {owarehouse?.name || t('select_warehouse')}
                                    </span>
                                </div>
                            </button>
                        </Dropdown>
                    </div>
                </div>
                <div className='flex items-center px-4 bg-blue-50 py-[10px] h-9 mb-3'>
                    <span className='font-medium text-black text-lmd'>{t('share_warehouse')}</span>
                </div>
                <div className='overflow-y-auto h-40'>
                    {permission.map((item, index) => (
                        <ItemPermissionSelect item={item} key={item.user?.id} onRemove={() => onRemove(item)} />
                    ))}

                    <div className='flex flex-row w-full px-3 items-center justify-between'>
                        <div className='flex flex-col w-2/4'>
                            <SelectEmployeeContainer onSelect={onSelectEmployee}
                                // isFirstSearch
                                placeholder={t('share_warehouse_placeholder')!}
                                disabledButtonAdd
                                excludeIds={permission.map((x) => x.user?.id) as number[]}
                            />
                        </div>
                        <div className='flex w-1/4 h-full items-start'>
                            <Dropdown
                                overlayStyle={{ zIndex: 99999 }}
                                placement='bottomRight'
                                trigger={['click']}
                                dropdownRender={()=>renderRole('')}
                                open={openRole}
                                onOpenChange={(value) => setOpenRole(value)}
                            >
                                <button
                                    onClick={() => {
                                        setOpenRole(true);
                                    }}
                                    className='space-x-1 w-full border-b justify-between flex py-2'
                                >
                                    <span className='text-lmd font-medium'>{t(role)}</span>
                                    <IconBase icon='arrowdown' size={'16px'} />
                                </button>
                            </Dropdown>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
};
