import { Dropdown, Tabs, TabsProps } from 'antd';
import { CreateStaffContextType, IPropsDataEmployeeRole, useCreateStaffContext } from 'core-modules';
import React from 'react';
import { useTranslation } from 'react-i18next';
import { Colors } from 'web-assets';
import { IconBase } from 'web-components';
import { ItemPOSAddressDropdown } from '../item-pos-address-dropdown';
import { ItemWorkAddressDropdown } from '../item-work-address-dropdown';

interface IProps {
    item: IPropsDataEmployeeRole;
    index: number;
}

export const ItemEmployeeRole = ({item, index}: IProps) => {
    const { data } = useCreateStaffContext() as CreateStaffContextType;
    const [isOpenAddAddress, setIsOpenAddAddress] = React.useState<boolean>(false);
    const [t, i18n, ready] = useTranslation('staff', { keyPrefix: 'create_staff' });

    const items: TabsProps['items'] = [
        {
            key: '1',
            label: (
                <div className='flex flex-row space-x-1 items-center'>
                    <IconBase icon='database' size={13} />
                    <span>{t('data_warehouse')}</span>
                </div>
            ),
            children: <ItemWorkAddressDropdown item={item.warehouse} key={item.id} />
        },
        {
            key: '2',
            label: (
                <div className='flex flex-row space-x-1 items-center'>
                    <IconBase icon='storehouse-outline' size={13} />
                    <span>{t('store')}</span>
                </div>
            ),
            children: <ItemPOSAddressDropdown item={item.pos} key={item.id} />
        }
    ];

    const renderDropdownAddAddress = () => {
        return (
            <div className='flex-none flex flex-row w-full bg-white h-[300px] border-[1px] border-gray-100 rounded'>
                <Tabs
                    className='w-full'
                    defaultActiveKey='1'
                    items={items}
                    size='small'
                    tabBarStyle={{ paddingLeft: 11 }}
                />
            </div>
        );
    };
    return (
        <div className='w-full py-[6px] flex flex-row border-b border-gray-100 pt-3 pb-2'>
            <div className='w-[85px] flex-none flex flex-row justify-center '>
                <span className='font-medium text-lmd'>{index + 1}</span>
            </div>
            <div className='w-full flex flex-row'>
                <div className='w-2/5 flex flex-row  space-x-1 group '>
                    <span className='font-medium text-lmd'>{item.name}</span>
                    <button
                        onClick={() => (data.roles = data.roles.slice(index + 1, 1))}
                        className=' flex flex-row items-start invisible group-hover:visible'
                    >
                        <IconBase icon='delete-outline' size={14} color={Colors.gray[400]} />
                    </button>
                </div>
                <div className='w-3/5 flex flex-row justify-between '>
                    <div className=' w-4/5 flex flex-col space-y-[9px]'>
                        {item.warehouse?.length === 0 && item.pos?.length === 0 ? (
                            <div>
                                <Dropdown
                                    dropdownRender={() => renderDropdownAddAddress()}
                                    open={isOpenAddAddress}
                                    placement='bottom'
                                    trigger={['click']}
                                    arrow={{ pointAtCenter: true }}
                                    onOpenChange={(value) => {
                                        setIsOpenAddAddress(value);
                                    }}
                                >
                                    <div className='flex flex-row w-full items-center justify-between space-x-1 border-b-[1px] border-gray-100'>
                                        <span className='font-normal text-md text-gray-500'>
                                            {t('select_work_address')}
                                        </span>
                                        <IconBase icon='arrowdown' size={16} />
                                    </div>
                                </Dropdown>
                            </div>
                        ) : (
                            <>
                                {item.warehouse?.map((warehouse) => (
                                    <span className='font-normal text-md'>
                                        {warehouse.name} - {warehouse.address}
                                    </span>
                                ))}
                                {item.pos?.map((pos) => (
                                    <span className='font-normal text-md'>
                                        {pos.name} - {pos.address}
                                    </span>
                                ))}
                                <Dropdown
                                    dropdownRender={() => renderDropdownAddAddress()}
                                    open={isOpenAddAddress}
                                    placement='bottom'
                                    trigger={['click']}
                                    arrow={{ pointAtCenter: true }}
                                    onOpenChange={(value) => {
                                        setIsOpenAddAddress(value);
                                    }}
                                >
                                    {!isOpenAddAddress ? (
                                        <button
                                            className='flex flex-row space-x-1'
                                            onClick={() => setIsOpenAddAddress(!isOpenAddAddress)}
                                        >
                                            <IconBase icon='add-outline' size={12} color={Colors.blue[400]} />
                                            <span className='font-normal text-lxs text-blue-400'>
                                                {t('add_address')}
                                            </span>
                                        </button>
                                    ) : (
                                        <div className='flex flex-row w-full items-center justify-between space-x-1 border-b-[1px] border-gray-100'>
                                            <span className='font-normal text-md text-gray-500'>
                                                <div className='flex flex-row space-x-1 items-center'>
                                                    <span className='font-normal text-md text-gray-500'>
                                                        {t('select_work_address')}
                                                    </span>
                                                </div>
                                            </span>
                                            <IconBase icon='arrowdown' size={16} />
                                        </div>
                                    )}
                                </Dropdown>
                            </>
                        )}
                    </div>
                </div>
            </div>
        </div>
    );
};
