import { Dropdown, MenuProps, Spin, Tooltip } from 'antd';
import classNames from 'classnames';
import { ListProductVariantOnlyProvider } from 'core-modules';
import debounce from 'debounce';
import { observer } from 'mobx-react';
import { useEffect, useMemo, useState } from 'react';
import { useTranslation } from 'react-i18next';
import InfiniteScroll from 'react-infinite-scroll-component';
import { CheckBox, IconBase } from "web-components";
import { DropdownSelectUnits } from './dropdown-select-unit';

interface IProps<T, F> {
    title?: string;
    setSelected?: (itemSelected: any) => void;
    isEmpty?: boolean;
    warehouseId?: number;
}

export const SelectProductsQuick = observer(<T, F>(props: IProps<T, F>) => {
    const [t, i18n, ready] = useTranslation('common');
    const [status, setStatus] = useState<'all' | 'selected'>('all');
    const [listSelected, setList] = useState<any[]>([]);
    const [isAll, setIsAll] = useState<boolean>(false);
    const [keyword, setKeyword] = useState("");
    const [sort, setSort] = useState<string>();
    const [sortName, setSortName] = useState<string>();
    const [isOpenUnit, setIsOpenUnit] = useState<boolean>(false);

    let provider = useMemo(() => {
        let p = new ListProductVariantOnlyProvider();
        p.setFilter({ type: "simple,group,bundle" })
        return p;
    }, [])

    useEffect(() => {
        provider.refreshData();
    }, [])

    useEffect(() => {
        if (props.isEmpty) {
            setList([])
        }
    }, [props.isEmpty])

    useEffect(() => {
        provider.setFilter({ ...provider.filter, query: keyword })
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

    useEffect(() => {
        props.setSelected && props.setSelected(listSelected);
    }, [listSelected]);

    const renderQuantityUnit = (item) => {
        const warehouse = props.warehouseId && item.qty?.find(x => String(x.warehouse_id) == String(props.warehouseId))?.qty_detail;

        let lstTemp = item.counting_units.map((unit) => {
            let lstTotalQty: any[] = [];
            for (let index = 0; index < item.qty.length; index++) {
                const element = item.qty[index];
                lstTotalQty = [...lstTotalQty, ...element?.qty_detail?.available];
            }
            let totalWithUnit = lstTotalQty.filter(x => x.counting_unit_id == unit.id).map(x => x.qty).reduce((a, b) => a + b, 0);
            let obj = {
                available: warehouse?.available?.find(x => x.counting_unit_id == unit.id)?.qty || 0,
                saleable: warehouse?.saleable?.find(x => x.counting_unit_id == unit.id)?.qty || 0,
                totalAvailable: totalWithUnit,
                ...unit,
            }
            return obj;
        })
        return <div>
            {lstTemp.map((unit, i) =>
                <div key={i} className="text-lxs space-x-3">
                    <span>{t('in_warehouse')}: {unit.available} {unit.name}/{unit.totalAvailable} {unit.name}</span>
                    <span>{t('saleable')}: {unit.saleable} {unit.name}</span>
                </div>
            )}
        </div>
    }

    const renderItem = (item) => {
        return (
            <div
                key={item.id}
                className={classNames('flex flex-row items-center justify-between px-4 py-2 border-b border-gray-100 hover:bg-gray-50',
                    { "bg-gray-50": listSelected.includes(item) }
                )}
            >
                <div className='flex flex-row w-full items-start'>
                    <img src={item.logo} className="w-9 h-9 flex-none" />
                    <div className="flex flex-[2] flex-col w-full text-left space-y-[2px]">
                        <Tooltip title=''>
                            <span className='text-lmd font-medium text-black'>{item?.name}</span>
                        </Tooltip>
                        <span className='text-lxs'>SKU: {item?.sku}</span>
                        <span className='text-lxs'>{t('barcode')}: {item?.barcode}</span>
                    </div>
                    {props.warehouseId && <div className='flex-[3]'>
                        {renderQuantityUnit(item)}
                    </div>
                    }
                </div>
                <CheckBox primary
                    checked={listSelected.includes(item) ? true : false}
                    onChange={() => onSelect(item)}
                />
            </div>
        );
    };

    const items: MenuProps['items'] = [
        {
            key: 'stocking',
            label: t('stocking')
        },
        {
            key: 'out_of_stock',
            label: t('out_of_stock')
        }
    ];

    const onSelectSort = (item) => {
        setSort(item.key);
        setSortName(item.key || '');
    };

    const renderDropdownUnit = () => {
        return (
            <div className='flex-none flex flex-col bg-white w-[343px] h-[264px] shadow-[0_4px_16px_rgba(0,0,0,0.13)]'>
                <DropdownSelectUnits />
                <div className="w-full px-2 py-2 border-t border-gray-100">
                    <button className='w-full h-[32px] flex justify-center items-center border border-blue-600'
                        onClick={() => setIsOpenUnit(false)}
                    >
                        <span className='font-medium text-blue-600h'>{t('confirm')}</span>
                    </button>
                </div>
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
                        {t('all')} ({provider?.total})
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

                <div className='w-full flex flex-row items-center space-x-1'>
                    <input
                        placeholder={t('search_product_placeholder') || ''}
                        className='w-full flex bg-transparent focus:outline-none focus:ring-2 focus:ring-transparent px-2 h-7 rounded border-[1px]
                        border-gray-100 text-lxs placeholder:text-black'
                        onChange={(e) => {
                            onChangeKeyword(e.target.value)
                        }}
                    />
                    <Dropdown
                        dropdownRender={() => renderDropdownUnit()}
                        open={isOpenUnit}
                        placement='bottom'
                        trigger={['click']}
                        arrow={{ pointAtCenter: true }}
                        onOpenChange={(value) => {
                            setIsOpenUnit(value);
                        }}
                    >
                        <button className='w-[135px] h-7 border rounded px-3 flex flex-none flex-row items-center space-x-2'>
                            <span className='text-lxs text-black'>{t('product_type')}</span>
                            <IconBase icon='arrowdown' size={12} />
                        </button>
                    </Dropdown>
                    <Dropdown
                        menu={{
                            items,
                            selectable: true,
                            onClick: onSelectSort
                        }}
                    >
                        <button className='w-[135px] h-7 border rounded px-3 flex flex-none flex-row items-center space-x-2'>
                            <span className='text-lxs'>{sortName ? t(sortName) : t('warehouse_status')}</span>
                            <IconBase icon='arrowdown' size={12} />
                        </button>
                    </Dropdown>
                </div>
                <div className='flex flex-row w-full items-center justify-end py-1 space-x-[31px]'>
                    <button onClick={onSelectAll}>
                        <span className='text-lxs text-blue-400'>{isAll ? t('unselect_all') : t('select_all')}</span>
                    </button>
                </div>
            </div>
            <div id={"scrollableSelectProduct"} className='w-full h-[270px] overflow-y-auto mt-1'>
                {status == 'all' && provider.data.length > 0 &&
                    <InfiniteScroll
                        dataLength={provider.data.length} //This is important field to render the next data
                        next={() => {
                            console.log('loadmore')
                            provider.fetchMore()
                        }}
                        // scrollThreshold={-50}
                        hasMore={provider.hasMore}
                        // refreshFunction={data_provider.refreshData}
                        loader={<div className="w-full items-center justify-center flex">
                            <Spin />
                        </div>}
                        scrollableTarget="scrollableSelectProduct"
                    >
                        {provider?.data?.map((item) => renderItem(item))}
                    </InfiniteScroll>
                }
                {status == 'all' && provider.isFetchData &&
                    <div className="w-full items-center justify-center flex">
                        <Spin />
                    </div>
                }
                {status == 'selected' && listSelected.map((item) => renderItem(item))}
            </div>
        </div>
    );
})