import { IPOS } from 'core-model';
import { IPropsAddress } from 'core-modules';
import { PosAPI } from 'core-server';
import { useEffect, useReducer, useState } from 'react';
import { useTranslation } from 'react-i18next';
import { CheckBox } from 'web-components';

interface IProps {
    item?: IPropsAddress[];
}

export const ItemPOSAddressDropdown = ({ item }: IProps) => {
    const [t, i18n, ready] = useTranslation('staff', { keyPrefix: 'create_staff' });
    const [search, setSearch] = useState<string>();
    const [, forceUpdate] = useReducer(x => x + 1, 0);
    // const poses = cacheService.listPOSAddress;
    const [listPOS, setListPOS] = useState<any>([]);

    useEffect(() => {
        PosAPI.listAddress({ page: 1, page_size: 100, query: search }).then((res) => {
            if (res.Status) {
                setListPOS(res.Data.data)
            }
        })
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
            {listPOS.map((pos: IPOS, index: number) => (
                <div key={index} className='flex flex-row w-full pl-[5px] hover:bg-gray-50 pt-[6px] pb-[2px]'>
                    <CheckBox
                        checked={item?.filter((e) => e.id === pos.id).length === 0 ? false : true}
                        onChange={() => {
                            item?.filter((e) => e.id === pos.id).length === 0
                                ? item?.push({
                                    id: pos.id,
                                    name: pos.name,
                                    address: pos.address
                                })
                                : item?.splice(
                                    item.indexOf({
                                        id: pos.id
                                    }),
                                    1
                                );
                            forceUpdate();
                        }}
                    />
                    <div className='flex flex-col space-y-[2px] items-start'>
                        <span className='font-medium text-lmd'>{pos.name}</span>
                        <span className='font-normal text-lxs text-gray-500'>{pos.address}</span>
                    </div>
                </div>
            ))}
        </div>
    );
};
