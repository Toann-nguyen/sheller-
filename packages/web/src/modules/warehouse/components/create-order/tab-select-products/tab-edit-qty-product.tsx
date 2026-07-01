import { Dropdown, MenuProps, Tooltip } from "antd";
import classNames from "classnames";
import { CURRENCY_MONEY } from "core-assets";
import { currencyFormat } from "core-common";
import debounce from "debounce";
import { observer } from "mobx-react";
import { useRef, useState } from "react";
import { useTranslation } from "react-i18next";
import { ButtonIcon, IconBase, InputEditing } from "web-components";

export const TabEditQtyProduct = observer(() => {
    const [t, i18n, ready] = useTranslation('warehouse', { keyPrefix: 'create_order' });
    const [sort, setSort] = useState<string>();
    const [sortName, setSortName] = useState<string>();
    const [keyword, setKeyword] = useState("");
    const refInputQty = useRef<any>();

    const onChangeKeyword = debounce((value) => {
        setKeyword(value)
    }, 500)

    const listSelected = [
        {
            id: 1,
            logo: 'https://ores.reseller.dev.ows.vn/images/product/nologo.png',
            name: 'TAL0202060A - (30m) - Tiếng Anh người lớn sơ cấp Talk260',
            barcode: 'TAL0202060A',
            sku: 'TAL0202060A',
            reason: t('reason_tab1')
        },
        {
            id: 2,
            logo: 'https://ores.reseller.dev.ows.vn/images/product/nologo.png',
            name: 'TAL0202060A - (30m) - Tiếng Anh người lớn sơ cấp Talk260',
            barcode: 'TAL0202060A',
            sku: 'TAL0202060A',
            reason: t('reason_tab2')
        },
        {
            id: 3,
            logo: 'https://ores.reseller.dev.ows.vn/images/product/nologo.png',
            name: 'TAL0202060A - (30m) - Tiếng Anh người lớn sơ cấp Talk260',
            barcode: 'TAL0202060A',
            sku: 'TAL0202060A',
            reason: ''
        }
    ]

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

    const changQty = (value) => {

    }

    const itemUnits: MenuProps['items'] = [
        {
            key: 1,
            label: `${CURRENCY_MONEY.VND}/1 khóa học`
        },
        {
            key: 2,
            label: `${CURRENCY_MONEY.VND}/1 buổi học`
        }
    ];

    const onSelectUnit = (item) => {
    };

    const renderItem = (item) => {
        return (
            <div
                key={item.id}
                className={classNames('w-full flex flex-row items-center space-x-2 px-4 py-2 border-b border-gray-100')}
            >
                <div className="w-full flex flex-row items-center space-x-2">
                    <div className='w-3/12 flex flex-row items-start space-x-1'>
                        <img src={item.logo} className="w-9 h-9" />
                        <div className="flex flex-col w-full text-left space-y-[2px]">
                            <Tooltip title=''>
                                <span className='text-lmd font-medium text-black'>{item?.name}</span>
                            </Tooltip>
                            <span className='text-lxs'>SKU: {item?.sku}</span>
                            <span className='text-lxs'>{t('barcode')}: {item?.barcode}</span>
                        </div>
                    </div>
                    {item.reason &&
                        <div className="w-5/12 flex flex-row items-start space-x-2">
                            <div className="w-1/3 flex flex-col justify-start">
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
                            <div className="w-1/3 flex flex-col justify-start">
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
                            <div className="w-1/3 flex flex-col justify-start">
                                <span className="text-lxs text-gray-500">{t('reason_label')}:</span>
                                <span className="font-medium text-lxs text-gray-900">{item.reason}</span>
                            </div>
                        </div>
                    }
                    {!item.reason &&
                        <div className="w-5/12 flex justify-center">
                            <div className="flex flex-col items-start">
                                <span className="text-lxs text-gray-500">{t('vendor')}:</span>
                                <span className="font-medium text-lxs text-gray-900">Cty cổ phần Ha Noi Computer</span>
                            </div>
                        </div>
                    }
                    <div className="w-2/12 flex flex-col justify-start items-center">
                        <span className="text-lxs text-gray-500">{t('latest_price')}:</span>
                        <span className="font-medium text-lmd text-gray-900">{currencyFormat(10000000)} {CURRENCY_MONEY.VND}</span>
                        <Dropdown
                        menu={{
                            items: itemUnits,
                            selectable: true,
                            onClick: onSelectUnit
                        }}
                    >
                        <button className='flex flex-none flex-row items-center space-x-2'>
                            <span className="text-lxs">{CURRENCY_MONEY.VND}/1 khóa học</span>
                            <IconBase icon='arrowdown' size={12} />
                        </button>
                    </Dropdown>
                    </div>
                    <div className="w-2/12 flex flex-col justify-end items-end">
                        <span className="text-lxs text-gray-500">{t('enter_qty')}:</span>
                        <InputEditing
                            ref={refInputQty}
                            onChange={(value) => changQty(value)}
                            className="w-full text-right line-clamp-1 truncate"
                        />
                    </div>
                </div>
                <div className="w-9 flex justify-end items-center">
                    <button>
                        <IconBase icon="delete-outline" size={16} />
                    </button>
                </div>
            </div>
        );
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
                        {/* <span className="text-xs text-gray-700">{provider?.data?.length}</span> */}
                        <span className="text-xs text-gray-700">{t('label_product')}</span>
                    </div>
                    <div className="flex flex-row items-center space-x-2">
                        {/* <span className="text-xs text-gray-700">1 {t('of')} {provider?.data?.length} {t('label_product')}</span> */}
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
                {/* {listSelected.map((item) => renderItem(item))} */}
            </div>
        </div>
    );
})