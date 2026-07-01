import { Dropdown, MenuProps, Spin } from 'antd';
import classNames from 'classnames';
import { ListProductVariantOnlyProvider } from 'core-modules';
import debounce from 'debounce';
import { observer } from 'mobx-react';
import { useEffect, useMemo, useState } from 'react';
import Barcode from 'react-barcode';
import { useTranslation } from 'react-i18next';
import InfiniteScroll from 'react-infinite-scroll-component';
import { ButtonBase, CheckBox, IconBase } from "web-components";
import { DropdownSelectUnits } from './dropdown-select-unit';
import { CategoriesContainer } from './modal-choice-quick-products/modal-categories/categories-container';

interface IProps<T, F> {
    title?: string;
    setSelected?: (itemSelected: any) => void;
    warehouse_id?: number;
    onSelection?: (items: T[]) => void;
    setCreateCombo?: (value: boolean) => void;
    onClose?: () => void;
    type: "group" | "bundle"
}

export const SelectProductComboQuick = observer(<T, F>(props: IProps<T, F>) => {
    const [t, i18n, ready] = useTranslation('common');
    const [status, setStatus] = useState<'all' | 'selected'>('all');
    const [isAll, setIsAll] = useState<boolean>(false);
    const [keyword, setKeyword] = useState("");
    const [sort, setSort] = useState<string>();
    const [sortName, setSortName] = useState<string>();
    const [isOpenUnit, setIsOpenUnit] = useState<boolean>(false);
    const [isOpenIndustrys, onOpenIndustrys] = useState<boolean>(false);
    const [category, setCategory] = useState<any[]>([])

    const handleCloseDropdown = () => {
        onOpenIndustrys(false)
    }

    const handleCategoriesSelect = (value) => {
        setCategory(value)
    }

    const onAdd = () => {
        props.onSelection && props.onSelection(provider.data.filter(x => x.selected));
        props.onClose && props.onClose()
        provider.refreshData();
    }

    let provider = useMemo(() => {
        let p = new ListProductVariantOnlyProvider();
        p.filter = {
            type: props.type,
            category_ids: category[category.length - 1]?.id
        }
        p.pageSize = 25;
        return p;
    }, [category])

    useEffect(() => {
        provider.refreshData();
    }, [])

    useEffect(() => {
        provider.setFilter({ ...provider.filter, query: keyword })
        provider.refreshData()
    }, [keyword])

    const onChangeKeyword = debounce((value) => {
        setKeyword(value)
    }, 500)

    const onSelect = (item) => {
        item.selected = !item.selected;
        if (item.selected) {
            item.quantity = 1;
        } else {
            item.quantity = 0;
        }

    };

    const onSelectAll = () => {
        if (isAll) {
            provider.data.map((item) => {
                item.quantity = 0;
                item.selected = false;
            })
            setIsAll(false);

        } else {
            provider.data.map((item) => {
                item.quantity = 1;
                item.selected = true;
            })
            setIsAll(true);
        }
    };

    const decreaseQuantity = (obj) => {
        if (obj.quantity > 0) {
            obj.quantity = obj.quantity - 1;
        }
        if (obj.quantity === 0)
            obj.selected = false
    };

    const increaseQuantity = (obj) => {
        if (obj.quantity != undefined) {
            obj.quantity = obj.quantity + 1;
        } else {
            obj.quantity = 1;
        }
        if (obj.quantity > 0) {
            obj.selected = true
        }
    };

    const handleInputChange = (obj, e) => {
        const newQuantity = Number(e.target.value);
        obj.quantity = newQuantity;
        if (!isNaN(newQuantity)) {
            obj.quantity = newQuantity;
        }
        if (obj.quantity > 0) {
            obj.selected = true
        } else {
            obj.selected = false
        }
    };

    const renderItem = (item) => {
        return (
            <div
                key={item.id}
                className={classNames('flex flex-row items-center  px-4 py-2 border-b border-gray-100 hover:bg-gray-50',
                )}
            >
                <CheckBox primary
                    checked={item.selected}
                    onChange={() => onSelect(item)}
                />
                <div className='w-1/3 flex items-start space-x-2'>
                    <img src={item.logo} className="w-20 h-12 object-cover" />
                    <div className="flex flex-col w-full text-left space-y-[2px]">
                        <span className='text-lmd font-medium text-black'>{item?.name}</span>
                        <span className='text-lxs'>{t("sku")} {item?.sku}</span>
                    </div>
                </div>
                <div className='w-1/5 items-center flex justify-center'>
                    <Barcode value={item?.barcode} fontSize={10} width={0.8} height={37} />
                </div>

                <div className='w-1/5 flex flex-col space-y-1 justify-center items-center'>
                    {props.warehouse_id &&
                        <>
                            <span className='text-xs text-gray-500'>{t("combo")}</span>
                            <span className='text-lmd font-medium'>{item.qty.find(x => x.warehouse_id === props.warehouse_id)?.quantity || 0}</span>
                        </>
                    }
                </div>
                <div className='w-1/5 flex flex-col justify-center items-center'>
                    <span className='text-xs text-gray-500'>{t("add_new")}</span>
                    <div className="flex w-20">
                        <button onClick={() => { decreaseQuantity(item) }}>
                            <IconBase icon="minas-outline" size={12} />
                        </button>
                        <input
                            className="focus:outline-none border-b w-10 text-center bg-transparent"
                            value={item.quantity || 0}
                            onChange={(e) => {
                                handleInputChange(item, e)
                            }}
                        />
                        <button onClick={() => { increaseQuantity(item) }}>
                            <IconBase icon="add-outline" size={12} />
                        </button>
                    </div>
                </div>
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
                        {t('selected')} ({provider.data.filter(x => x.selected).length})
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
                    {/* <Dropdown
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
                    </Dropdown> */}
                    <Dropdown
                        dropdownRender={()=><CategoriesContainer
                            listSelected={(value) => handleCategoriesSelect(value)}
                            onCloseDropdown={handleCloseDropdown} />}
                        open={isOpenIndustrys}
                        placement='bottomRight'
                        trigger={['click']}
                        arrow={{ pointAtCenter: true }}
                        onOpenChange={(value) => {
                            onOpenIndustrys(value);
                        }}
                    >
                        <button className='w-[135px] focus:ring-1 h-7 border px-3 flex flex-none flex-row items-center space-x-2'>
                            <IconBase icon='filter-outline' size={12} />
                            <span className='text-lxs text-black'>{t('industry')}</span>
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
                    <button onClick={() => { onSelectAll() }}>
                        <span className='text-lxs text-blue-400'>{isAll ? t('unselect_all') : t('select_all')}</span>
                    </button>
                </div>
            </div>
            <div id={"scrollableDiv1"} className='w-full h-[270px] overflow-y-auto mt-1'>
                {status == 'all' && provider.data.length > 0 &&
                    <InfiniteScroll
                        dataLength={provider.data.length}
                        next={() => {
                            provider.fetchMore()
                        }}
                        // scrollThreshold={-50}
                        hasMore={provider.hasMore}
                        // refreshFunction={data_provider.refreshData}
                        loader={<div className="w-full items-center justify-center flex">
                            <Spin />
                        </div>}
                        scrollableTarget="scrollableDiv1"
                    >
                        {provider?.data?.map((item) => renderItem(item))}
                    </InfiniteScroll>
                }
                {status == 'all' && provider.isFetchData &&
                    <div className="w-full h-full items-center justify-center flex">
                        <Spin />
                    </div>
                }
                {status == 'selected' && provider.data.filter(x => x.selected).map((item) => renderItem(item))}
            </div>
            <div className='flex-none h-[52px] w-full px-3 flex flex-row items-center justify-between  border-t-[1px] border-gray-100'>
                <ButtonBase label={props.type == 'group' ? t('add_combo') || "" : t('add_product')  || ""} size='xs'
                    onClick={() => props.setCreateCombo && props.setCreateCombo(true)} className="flex-none"
                    template="ActionBlueNoBorder"
                    iconLeft="add-outline"
                />
                <div className='flex flex-row justify-end items-center h-full w-full space-x-2 '>
                    <ButtonBase label={t('cancel') || ''} size='xs' onClick={() => props.onClose && props.onClose()} />
                    <ButtonBase
                        template='ActionBlueOutline'
                        size='xs'
                        label={t('complete') || ''}
                        onClick={onAdd}
                    />
                </div>
            </div>
        </div>
    );
})