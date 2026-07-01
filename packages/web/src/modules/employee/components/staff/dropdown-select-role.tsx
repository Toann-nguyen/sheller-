import { Dropdown } from 'antd';
import { CreateStaffContextType, ListRoleProvider, useCreateStaffContext } from 'core-modules';
import { observer } from 'mobx-react';
import moment from 'moment';
import React, { useEffect, useMemo, useState } from 'react';
import { useTranslation } from 'react-i18next';
import { Colors } from 'web-assets';
import { IconBase } from 'web-components';

interface IProps {
    placeholder?: string;
}

export const DropdownSelectRole = observer(({ placeholder }: IProps) => {
    const [t, i18n, ready] = useTranslation('staff', { keyPrefix: 'create_staff' });
    const [isOpenAddPosition, setIsOpenAddPosition] = React.useState<boolean>(false);
    const [isActiveDropdown, setIsActiveDropdown] = React.useState<boolean>(false);
    const { data, onSubmit } = useCreateStaffContext() as CreateStaffContextType;
    const [keyword, setKeyword] = useState<string>()
    const provider = useMemo(() => {
        let p = new ListRoleProvider();
        p.setFilter({ pageSize: 100 })
        return p;
    }, [])
    useEffect(() => {
        provider.refreshData();
    }, [])

    useEffect(() => {
        if (keyword) {
            provider.filter.query = keyword;
            provider.refreshData()
        }
    }, [keyword])
    const onBlurChange = () => {
        setTimeout(() => {
            setIsOpenAddPosition(false);
            setIsActiveDropdown(false);
        }, 300);
    };



    const renderDropdownAddPosition = () => {
        return (
            <div className='flex-none w-full bg-white'>
                <div className='flex flex-col h-[250px] w-full  overflow-y-auto border-x border-gray-100'>
                    {provider.data.map((item, index) => (
                        <button
                            key={index}
                            className='w-full'
                            onClick={() => {
                                data.roles.push({ id: item.id, name: item.name, warehouse: [], pos: [] });
                                setIsOpenAddPosition(false);
                            }}
                        >
                            <div className='flex flex-row w-full hover:bg-gray-50 border-b border-gray-100 py-1 pl-3 pr-[10px]'>
                                <div className='w-1/2 space-y-[2px] flex flex-col items-start'>
                                    <span className='font-medium text-lmd'>{item.name}</span>
                                    <div className='flex flex-row space-x-1'>
                                        <IconBase icon='clock-outline' size={12} />
                                        <div className='flex flex-row space-x-1'>
                                            <span className='font-normal text-lxs text-gray-700'>{t('create_at')}</span>
                                            <span className='font-normal text-lxs text-gray-700'>{moment(item.create_at).format('DD/MM/YYYY')}</span>
                                        </div>
                                    </div>
                                </div>
                                <div className='w-1/2 flex flex-row justify-end'>
                                    {/* <div className='flex flex-row space-x-1'>
                                        <span className='font-normal text-lxs text-gray-700'>{t('tag')}</span>
                                        <span className='font-normal text-lxs text-gray-700'>{item.assigned}</span>
                                    </div> */}
                                </div>
                            </div>
                        </button>
                    ))}
                </div>
            </div>
        );
    };

    return (
        <div className='w-full'>
            <Dropdown
                dropdownRender={() => renderDropdownAddPosition()}
                open={isActiveDropdown}
                placement='bottom'
                trigger={['click']}
                arrow={{ pointAtCenter: true }}
                onOpenChange={(value) => {
                    setIsActiveDropdown(value);
                }}
            >
                {!isOpenAddPosition ? (
                    <button
                        className='pt-[6px] flex flex-row space-x-1'
                        onClick={() => setIsOpenAddPosition(!isOpenAddPosition)}
                    >
                        <IconBase icon='add-outline' size={12} color={Colors.blue[400]} />
                        <span className='font-normal text-lxs text-blue-400'>{t('add_role')}</span>
                    </button>
                ) : (
                    <div className='flex flex-row w-full space-x-1 border-b border-blue-600 items-center'>
                        <IconBase icon='search-outline' size={16} />
                        <input
                            autoFocus
                            onChange={(e) => {
                                setKeyword(e.target.value)
                            }}
                            className=' focus: outline-none'
                            placeholder={placeholder}
                        />
                    </div>
                )}
            </Dropdown>
        </div>
    );
});
