import { IWarehouseAddress } from 'core-model';
import { IPropsAddress, ListWarehouseProvider } from 'core-modules';
import { observer } from 'mobx-react';
import { useEffect, useMemo, useReducer, useState } from 'react';
import { useTranslation } from 'react-i18next';
import { CheckBox } from 'web-components';

interface IProps {
    item?: IPropsAddress[];
}

export const ItemWorkAddressDropdown = observer(({ item }: IProps) => {
    const [t, i18n, ready] = useTranslation('staff', { keyPrefix: 'create_staff' });
    const [search, setSearch] = useState<string>();
    const [, forceUpdate] = useReducer(x => x + 1, 0);
    let provider = useMemo(() => {
        let p = new ListWarehouseProvider();
        p.setFilter({ pageSize: 100, is_active: 1 })
        return p;
    }, []);
    useEffect(() => {
        provider.filter.query = search;
        provider.refreshData();
    }, [search])
    const onSearch = (value: string) => {
        setSearch(value);
    };
    return (
        <div className='flex flex-col h-full w-full rounded overflow-y-auto'>
            <div className='pl-3 pr-[5px] w-full mb-1'>
                <input
                    value={search}
                    onChange={(e) => onSearch(e.target.value)}
                    className=' border border-gray-100 rounded focus:outline-none w-full px-2 py-[7px] font-normal text-lxs'
                    placeholder={t('search')!}
                />
            </div>
            {provider.data.map((warehouse: IWarehouseAddress, index: number) => (
                <div key={index} className='flex flex-row w-full pl-[5px] hover:bg-gray-50 pt-[6px] pb-[2px]'>
                    <CheckBox
                        checked={item?.filter((e) => e.id === warehouse.id).length === 0 ? false : true}
                        onChange={() => {
                            item?.filter((e) => e.id === warehouse.id).length === 0
                                ? item?.push({
                                    id: warehouse.id,
                                    name: warehouse.name,
                                    address: warehouse.address
                                })
                                : item?.splice(
                                    item.indexOf({
                                        id: warehouse.id
                                    }),
                                    1
                                );
                            forceUpdate();
                        }}
                    />
                    <div className='flex flex-col space-y-[2px] items-start'>
                        <span className='font-medium text-lmd'>{warehouse.name}</span>
                        <span className='font-normal text-lxs text-gray-500'>{warehouse.address}</span>
                    </div>
                </div>
            ))}
        </div>
    );
});
