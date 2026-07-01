import { Dropdown, MenuProps, Tooltip } from 'antd';
import classNames from 'classnames';
import { ListBookingProductWarehouseProvider } from 'core-modules';
import debounce from 'debounce';
import { observer } from 'mobx-react';
import moment from 'moment';
import { useEffect, useMemo, useState } from 'react';
import { useTranslation } from 'react-i18next';
import { CheckBox } from "web-components";
import { ButtonIcon, IconBase } from '../components/common';

interface IProps<T, F> {
    title?: string;
    setSelected?: (itemSelected: any) => void;
}

export const SelectPurchaseOrdersContainer = observer(<T, F>(props: IProps<T, F>) => {
    const [t, i18n, ready] = useTranslation('warehouse', { keyPrefix: 'create_warehouse' });
    const [status, setStatus] = useState<'all' | 'selected'>('all');
    const [sort, setSort] = useState<string>('new_old');
    const [sortName, setSortName] = useState(t('new_old') || '');
    const [listSelected, setList] = useState<any[]>([]);
    const [isAll, setIsAll] = useState<boolean>(false);
    const [keyword, setKeyword] = useState("");
    let provider = useMemo(() => {
        let p = new ListBookingProductWarehouseProvider();
        p.setFilter({ pageSize: 100 })
        return p;
    }, []);

    useEffect(() => {
        provider.refreshData();
    }, []);

    useEffect(() => {
        provider.filter.query = keyword;
        provider.refreshData();
    }, [keyword])

    const items: MenuProps['items'] = [
        {
            key: 'new_old',
            label: t('new_old')
        },
        {
            key: 'old_new',
            label: t('old_new')
        }
    ];

    const onChangeKeyword = debounce((value) => {
        setKeyword(value)
    }, 500)

    const onSelectSort = (item) => {
        setSort(item.key);
        setSortName(t(item.key) || '');
    };

    const onSelect = (item) => {
        if (listSelected.includes(item)) {
            setList(listSelected.filter((x) => x != item));
            setIsAll(false);
        } else {
            setList([...listSelected, item]);
        }
    };

    const onSelectAll = () => {
        if (provider.total === listSelected.length) {
            setList([]);
            setIsAll(false);
        } else {
            setList(provider.data);
            setIsAll(true);
        }
    };

    useEffect(() => {
        props.setSelected && props.setSelected(listSelected);
    }, [listSelected]);

    const renderItem = (item) => {
        return (
            <div
                key={item.id}
                className={classNames('flex flex-row items-center justify-between px-4 py-2 border-b border-gray-100 hover:bg-gray-50',
                    { "bg-gray-50": listSelected.includes(item) }
                )}
            >
                <div className='flex flex-col w-full items-start'>
                    <Tooltip title=''>
                        <div className='w-full mb-[2px]'>
                            <span className='text-lmd font-medium text-black'>{item.code}</span>
                        </div>
                    </Tooltip>
                    <div className='flex flex-row items-center space-x-[66px]'>
                        <div className='flex flex-row items-center space-x-1'>
                            <IconBase icon='clock-outline' size={12} />
                            <span className='text-lxs'>{t('sort_created')}: {moment(item.created_at).format('DD/MM/YYYY')}</span>
                        </div>
                        <div className='flex flex-row items-center space-x-1'>
                            <IconBase icon='clock-outline' size={12} />
                            <span className='text-lxs'>{t('person_create')}: {item.created_by.fullname}</span>
                        </div>
                        <div className='flex flex-row items-center space-x-1'>
                            <IconBase icon='clock-outline' size={12} />
                            <span className='text-lxs'>{t('import_deadline')}: {moment(item.import_at).format('DD/MM/YYYY')}</span>
                        </div>
                    </div>
                </div>
                <CheckBox primary
                    checked={listSelected.includes(item) ? true : false}
                    onChange={() => onSelect(item)}
                />
            </div>
        );
    };

    return (
        <div className={classNames('relative w-full h-full flex flex-col ')}>
            <div className='flex flex-col px-4 items-center'>
                <div className='flex flex-row items-center space-x-2 w-full py-3 '>
                    <button
                        className={classNames(
                            'text-xs',
                            {
                                'text-black border-b-[1px] border-b-blue-600': status == 'all'
                            },
                            {
                                'text-gray-500 border-b-[1px] border-b-transparent': status != 'all'
                            }
                        )}
                        onClick={() => setStatus('all')}
                    >
                        {t('all')} ({provider.total})
                    </button>
                    <button
                        className={classNames(
                            'text-xs',
                            {
                                'text-black border-b-[1px] border-b-blue-600': status == 'selected'
                            },
                            {
                                'text-gray-500 border-b-[1px] border-b-transparent': status != 'selected'
                            }
                        )}
                        onClick={() => setStatus('selected')}
                    >
                        {t('selected')} ({listSelected.length})
                    </button>
                </div>

                <div className='w-full flex flex-row items-center justify-between'>
                    <input
                        placeholder={t('search_code') || ''}
                        className='w-full flex bg-transparent focus:outline-none focus:ring-2 focus:ring-transparent px-2 h-7 rounded border-[1px]
                        border-gray-100'
                        onChange={(e) => {
                            onChangeKeyword(e.target.value)
                        }}
                    />
                    <div className='flex flex-row w-full items-center justify-end space-x-[31px]'>
                        <Dropdown
                            menu={{
                                items,
                                selectable: true,
                                defaultSelectedKeys: [sort],
                                onClick: onSelectSort
                            }}
                        >
                            <div className='flex flex-row items-center'>
                                <ButtonIcon icon='sort-down-outline' size='xxs' />
                                <span className='text-lxs'>{t('sort_created')}: {sortName}</span>
                            </div>
                        </Dropdown>
                        <button onClick={onSelectAll}>
                            <span className='text-lxs text-blue-400'>{isAll ? t('cancel_choose_all') : t('choose_all')}</span>
                        </button>
                    </div>
                </div>
            </div>
            <div className='w-full overflow-y-auto mt-1'>
                {status == 'all' && <>{provider.data.filter(x => x.code?.includes(keyword.trim())).map((item) => renderItem(item))}</>}
                {status == 'selected' && listSelected.map((item) => renderItem(item))}
            </div>
        </div>
    );
})