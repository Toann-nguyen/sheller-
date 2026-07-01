import { Dropdown, MenuProps, Tooltip } from "antd";
import classNames from "classnames";
import { CURRENCY_MONEY } from "core-assets";
import { currencyFormat } from "core-common";
import { ListProductProvider } from "core-modules";
import debounce from "debounce";
import { observer } from "mobx-react";
import { useEffect, useMemo, useState } from "react";
import { useTranslation } from "react-i18next";
import { ButtonIcon, CheckBox, IconBase } from "web-components";

export const SelectProductsQtyContainer = observer(() => {
    const [t, i18n, ready] = useTranslation('warehouse', { keyPrefix: 'create_order' });
    const [sort, setSort] = useState<string>();
    const [sortName, setSortName] = useState<string>();
    const [listSelected, setList] = useState<any[]>([]);
    const [isAll, setIsAll] = useState<boolean>(false);
    const [keyword, setKeyword] = useState("");

    let provider = useMemo(() => {
        let p = new ListProductProvider();
        p.pageSize = 5;
        return p;
    }, [])

    useEffect(() => {
        provider.refreshData();
    }, [])

    useEffect(() => {
        provider.setFilter({ query: keyword })
        provider.refreshData()
    }, [keyword])

    const onChangeKeyword = debounce((value) => {
        setKeyword(value)
    }, 500)

    const onSelect = (item) => {
        if (listSelected.includes(item)) {
            setList(listSelected.filter((x) => x != item));
            setIsAll(false);
        } else {
            setList([...listSelected, item]);
        }
    };

    const onSelectAll = () => {
        if (provider?.data?.length === listSelected.length) {
            setList([]);
            setIsAll(false);
        } else {
            setList(provider?.data);
            setIsAll(true);
        }
    };

    const renderItem = (item) => {
        return (
            <div
                key={item.id}
                className={classNames('w-full flex flex-row items-center space-x-3 px-4 py-2 border-b border-gray-100 hover:bg-gray-50',
                    { "bg-gray-50": listSelected.includes(item) }
                )}
            >
                <div className='w-5/12 flex flex-row items-start pr-6'>
                    <img src={item.logo} className="w-9 h-9" />
                    <div className="flex flex-col w-full text-left space-y-[2px]">
                        <Tooltip title=''>
                            <span className='text-lmd font-medium text-black'>{item?.name}</span>
                        </Tooltip>
                        <span className='text-lxs'>SKU: {item?.sku}</span>
                        <span className='text-lxs'>{t('barcode')}: {item?.barcode}</span>
                    </div>
                </div>
                <div className="w-2/12 flex flex-col justify-start">
                    <span className="text-lxs text-gray-500">{t('inventory')}:</span>
                    <div className="flex flex-row items-center space-x-2 px-2">
                        <span className="font-medium text-lxs text-gray-900">&bull;</span>
                        <span className="font-medium text-lxs text-gray-900">Kho 1: 10</span>
                    </div>
                    <div className="flex flex-row items-center space-x-2 px-2">
                        <span className="font-medium text-lxs text-gray-900">&bull;</span>
                        <span className="font-medium text-lxs text-gray-900">{t('total_warehouse')}: 100</span>
                    </div>
                </div>
                <div className="w-2/12 flex flex-col justify-start">
                    <span className="text-lxs text-gray-500">{t('norm')}:</span>
                    <div className="flex flex-row items-center space-x-2 px-2">
                        <span className="font-medium text-lxs text-gray-900">&bull;</span>
                        <span className="font-medium text-lxs text-gray-900">{t('min')}: 15</span>
                    </div>
                    <div className="flex flex-row items-center space-x-2 px-2">
                        <span className="font-medium text-lxs text-gray-900">&bull;</span>
                        <span className="font-medium text-lxs text-gray-900">{t('max')}: 100</span>
                    </div>
                </div>
                <div className="w-2/12 flex flex-col justify-center items-center">
                    <span className="text-lxs text-gray-500">{t('latest_price')}:</span>
                    <span className="font-medium text-lmd text-gray-900">{currencyFormat(10000000)} {CURRENCY_MONEY.VND}</span>
                    <span className="text-lxs">{CURRENCY_MONEY.VND}/1 khóa học</span>
                </div>
                <div className="w-1/12 flex justify-end items-center">
                    <CheckBox primary
                        checked={listSelected.includes(item) ? true : false}
                        onChange={() => onSelect(item)}
                    />
                </div>
            </div>
        );
    };

    const itemSorts: MenuProps['items'] = [
        {
            key: 'most_at_least',
            label: t('most_at_least')
        },
        {
            key: 'at_least_most',
            label: t('at_least_most')
        },
        {
            key: 'high_low',
            label: t('high_low')
        },
        {
            key: 'low_hight',
            label: t('low_hight')
        }
    ];

    const onSelectSort = (item) => {
        setSort(item.key);
        setSortName(item.key || '');
    };

    return (
        <div className={classNames('relative w-full h-[390px] flex flex-col ')}>
            <div className='flex flex-col items-center'>
                <div className='w-full flex flex-row items-center justify-between space-x-1 py-2 px-4'>
                    <input
                        placeholder={t('search_product') || ''}
                        className='w-1/3 flex bg-transparent focus:outline-none focus:ring-2 focus:ring-transparent px-1 h-4 border-b-[1px]
                        border-gray-400 text-lxs placeholder:text-gray-500'
                        onChange={(e) => {
                            onChangeKeyword(e.target.value)
                        }}
                    />
                    <Dropdown
                        menu={{
                            items: itemSorts,
                            selectable: true,
                            onClick: onSelectSort
                        }}
                    >
                        <button className='flex flex-none flex-row items-center space-x-2'>
                            <IconBase icon='sort-outline' size={12} />
                            <span className='text-lxs'>{sortName ? t(sortName) : t('modal_suggest_sort')}</span>
                            <IconBase icon='arrowdown' size={12} />
                        </button>
                    </Dropdown>
                </div>
                <div className="h-[30px] w-full flex-none flex justify-between items-center bg-gray-50 px-4">
                    <div className="flex flex-row space-x-1 items-center">
                        <span className="text-xs text-gray-700">{t("show")}</span>
                        <span className="text-xs text-gray-700">{provider?.data?.length}</span>
                        <span className="text-xs text-gray-700">{t('label_product')}</span>
                    </div>
                    <div className="flex flex-row items-center space-x-2">
                        <button onClick={onSelectAll}>
                            <span className='text-lxs text-blue-400 italic underline underline-offset-2'>{isAll ? t('unselect_all') : t('select_all')}</span>
                        </button>
                        <span className="text-xs text-gray-700">1 {t('of')} {provider?.data?.length} {t('label_product')}</span>
                        <div className="flex flex-row items-center">
                            <ButtonIcon icon="arrowleft"
                                onClick={() => { }}
                                size="xs"
                                className=""
                            />
                            <ButtonIcon icon="arrowright"
                                onClick={() => { }}
                                size="xs"
                                className=""
                            />
                        </div>
                    </div>
                </div>
            </div>
            <div className='w-full overflow-y-auto mt-1'>
                {provider?.data?.map((item) => renderItem(item))}
            </div>
        </div>
    );
})