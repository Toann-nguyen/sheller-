import { Dropdown, Spin, Tooltip } from 'antd';
import classNames from 'classnames';
import { ListProductVariantOnlyProvider } from 'core-modules';
import { IProduct } from 'core-server';
import debounce from 'debounce';
import { observer } from 'mobx-react';
import { useEffect, useMemo, useState } from 'react';
import Barcode from 'react-barcode';
import { useTranslation } from 'react-i18next';
import InfiniteScroll from 'react-infinite-scroll-component';
import { CheckBox, IconBase, ImageView } from "web-components";
import { CategoriesContainer } from './modal-choice-quick-products/modal-categories/categories-container';

interface IProps<T, F> {
    title?: string;
    setSelected?: (itemSelected: IProduct[]) => void;
    isEmpty?: boolean;
    warehouseId?: number;
}

export const SelectProductsQuickV2 = observer(<T, F>(props: IProps<T, F>) => {
    const [t, i18n, ready] = useTranslation('common');
    const [status, setStatus] = useState<'all' | 'selected'>('all');
    const [listSelected, setList] = useState<IProduct[]>([]);
    const [isAll, setIsAll] = useState<boolean>(false);
    const [keyword, setKeyword] = useState("");
    const [isOpenIndustrys, onOpenIndustrys] = useState<boolean>(false);
    const [category, setCategory] = useState<any[]>([])


    let provider = useMemo(() => {
        let p = new ListProductVariantOnlyProvider();
        p.pageSize = 5;
        return p;
    }, [])

    useEffect(() => {
        if (props.isEmpty) {
            setList([])
        }
    }, [props.isEmpty])

    useEffect(() => {
        provider.setFilter({
            query: keyword,
            is_service: 0,
            type: "bundle,group,simple",
            category_ids: category && category.length > 0 ? category[category.length - 1].id : undefined
        })
        provider.refreshData()
    }, [keyword, category])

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

    const handleCloseDropdown = () => {
        onOpenIndustrys(false)
    }

    const handleCategoriesSelect = (value) => {
        setCategory(value)
    }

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

    const renderItem = (item, index) => {
        return (
            <div
                key={index}
                className={classNames('flex flex-row gap-4 items-center min-h-[56px] px-4 py-2 border-b border-gray-100 hover:bg-gray-50',
                    { "bg-gray-50": listSelected.includes(item) }
                )}
            >
                <CheckBox primary
                    className='w-[33px]'
                    checked={listSelected.includes(item) ? true : false}
                    onChange={() => onSelect(item)}
                />
                <ImageView className="w-[72px] h-[40px] mr-2 border" id={item.image_ids && item?.image_ids[0]} />
                <div className="flex flex-[3] flex-col text-left space-y-[2px]">
                    <Tooltip title=''>
                        <span className='text-lmd font-medium text-black'>{item.name}</span>
                    </Tooltip>
                    <span className='text-lxs'>SKU: {item?.sku}</span>
                </div>
                {props.warehouseId && <div className='flex-[3]'>
                    {renderQuantityUnit(item)}
                </div>}
                <div className="min-w-[165px] h-full flex flex-col items-center">
                    <Barcode value={item.barcode} width={0.8} height={44} displayValue={false} margin={0} marginLeft={undefined} marginRight={undefined} />
                    <span className="text-lsm font-normal">{item.barcode}</span>
                </div>
            </div>
        );
    };

    return (
        <div className={classNames('relative w-full h-full flex flex-col ')}>
            {/* filter */}
            <div className='flex flex-col px-4 items-center space-y-1'>
                <div className='flex flex-row items-center border-b-[1px] space-x-2 w-full pt-3 '>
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
                        {t('all')} ({provider?.data?.length})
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
                {status == "all" && <>
                    <div className='w-full flex flex-row items-center space-x-1'>
                        <input
                            placeholder={t('search_product_placeholder') || ''}
                            className='w-full flex outline-none px-2 h-7 rounded border-[1px]
                            border-gray-100 text-lxs placeholder:text-gray-400'
                            onChange={(e) => {
                                onChangeKeyword(e.target.value)
                            }}
                        />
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

                    </div>

                    <div className='w-full text-sm font-normal border-y-[1px] py-2'>
                        {category && category.length <= 1 &&
                            <div>{t("all_industry")}</div>
                        }
                        {category && category.length > 0 && category.map((el, index) =>
                            <>
                                {el.name && <span key={index}>{el.name} {index == category.length - 1 ? "" : ">"}</span>}
                            </>
                        )}
                    </div>
                    <div className='flex flex-row w-full items-center justify-start py-1 space-x-[31px]'>
                        <button onClick={onSelectAll}>
                            <span className='text-lxs text-blue-400'>{isAll ? t('unselect_all') : t('select_all')}</span>
                        </button>
                    </div>
                </>}
            </div>
            {/* render item */}

            {status == 'all' &&
                <div id={"modalChooseQuickProductV1"} className='w-full h-[270px] overflow-y-auto mt-1'>
                    {provider.data.length > 0 &&
                        <InfiniteScroll
                            dataLength={provider.data.length} //This is important field to render the next data
                            next={() => {
                                provider.fetchMore()
                            }}
                            scrollThreshold={-50}
                            hasMore={provider.hasMore}
                            // refreshFunction={data_provider.refreshData}
                            loader={<div className="w-full items-center justify-center flex">
                                <Spin />
                            </div>}
                            scrollableTarget="modalChooseQuickProductV1"
                        >
                            {provider.data.map((item, index) => renderItem(item, index))}
                        </InfiniteScroll>
                    }
                    {provider.isFetchData &&
                        <div className={classNames("w-full items-center justify-center flex ", { "h-[300px]": provider.data.length === 0 })}>
                            <Spin />
                        </div>
                    }
                </div>
            }
            {status == 'selected' &&
                <div className='w-full h-[270px] overflow-y-auto mt-1'>
                    {listSelected.map((item, index) => renderItem(item, index))}
                </div>

            }
        </div>
    );
})